// scenario-kit 문서 검증 모형 (Issue #7). 앱 구현이 아니다. 외부 의존성·네트워크·외부 AI 호출 없음.
// 실행: 저장소 루트에서 `node docs/product/scenario-kit/verify/check-kit.mjs`
// 기획서 3.3~3.7, 규격 1.3~5절 규칙을 최소 모형으로 옮겨 가상 예시와 가상 반례를 재현한다.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const KIT = 'docs/product/scenario-kit';
const EX = `${KIT}/examples`;
let fails = 0;
let passes = 0;
const check = (cond, name) => {
  if (cond) passes++; else fails++;
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}`);
};
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const clone = (x) => JSON.parse(JSON.stringify(x));

// ---------- 0. 예시 파싱 ----------
const J = {};
for (const f of fs.readdirSync(path.join(ROOT, EX))) {
  try { J[f] = JSON.parse(read(`${EX}/${f}`)); check(true, `parse ${f}`); }
  catch (e) { check(false, `parse ${f}: ${e.message}`); }
}
const EX06 = J['scenario-package.EX-06.json'];
const EX07 = J['scenario-package.EX-07.draft.json'];
const REP = J['import-report.EX-07.json'];
const REPB = J['import-report.EX-07-blocked.json'];
const SUM = J['learning-summary.example.json'];

// ---------- 공통 도우미 ----------
const walk = (x, p = '', out = []) => {
  if (typeof x === 'string') out.push([p, x]);
  else if (Array.isArray(x)) x.forEach((v, i) => walk(v, `${p}/${i}`, out));
  else if (x && typeof x === 'object') for (const k of Object.keys(x)) walk(x[k], `${p}/${k}`, out);
  return out;
};
const canon = (x) => Array.isArray(x) ? x.map(canon)
  : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, canon(x[k])])) : x;
const fingerprint = (p) => {
  const { id, version, base_version, ...rest } = p.scenario;
  return crypto.createHash('sha256').update(JSON.stringify(canon({ scenario: rest, public: p.public, private: p.private }))).digest('hex');
};
const REQ = ['root_cause', 'states', 'observations', 'recovery_rules', 'verification', 'hints', 'rubric'];

// 6단계 의미 일관성 (기획서 3.3 / 규격 1.3)
function consistency(p) {
  const pr = p.private || {};
  const missing = REQ.filter((k) => !(k in pr)).map((k) => `/private/${k}`);
  if (missing.length) return { missing, errors: [] };
  const errors = [];
  const S = new Set(pr.states.list);
  if (!S.has(pr.states.initial)) errors.push('/private/states/initial');
  const key = new Set(); const cmds = new Set();
  pr.observations.forEach((o, i) => {
    if (!S.has(o.state)) errors.push(`/private/observations/${i}/state`);
    const k = `${o.state}|${o.command}`;
    if (key.has(k)) errors.push(`/private/observations/${i}`);
    key.add(k); cmds.add(o.command);
  });
  for (const c of cmds) for (const s of S) if (!key.has(`${s}|${c}`)) errors.push(`STATE_COMMAND_MISSING ${s}`);
  pr.recovery_rules.forEach((r, i) => {
    r.from.forEach((f) => { if (!S.has(f)) errors.push(`/private/recovery_rules/${i}/from`); });
    if (!S.has(r.to)) errors.push(`/private/recovery_rules/${i}/to`);
  });
  const v = pr.verification;
  const vo = v.observation_ids.map((id) => pr.observations.find((o) => o.id === id));
  if (vo.some((o) => !o || o.state !== v.state)) errors.push('/private/verification/observation_ids');
  const metrics = (p.public.incident.alerts || []).flatMap((a) => a.name.split(/\s+/)).filter((w) => /^[a-z]+\d+$/i.test(w));
  for (const m of metrics) if (!vo.some((o) => o && o.output.includes(m))) errors.push(`VERIFY_METRIC_MISSING ${m}`);
  const reach = new Set([pr.states.initial]); let grew = true;
  while (grew) { grew = false; for (const r of pr.recovery_rules) if (r.safety === 'safe' && r.from.some((f) => reach.has(f)) && !reach.has(r.to)) { reach.add(r.to); grew = true; } }
  if (!reach.has(v.state)) errors.push('NO_SAFE_PATH');
  for (const h of ['H1', 'H2', 'H3', 'H4']) if (!pr.hints[h]) errors.push(`/private/hints/${h}`);
  for (const c of p.scenario.concepts) {
    if (!pr.rubric[c]) { errors.push(`RUBRIC_LEVELS_REQUIRED ${c}`); continue; }
    for (const l of ['L0', 'L1', 'L2']) if (!pr.rubric[c][l]) errors.push(`RUBRIC_LEVELS_REQUIRED ${c} ${l}`);
  }
  for (const k of Object.keys(pr.rubric)) if (!p.scenario.concepts.includes(k)) errors.push(`RUBRIC_EXTRA ${k}`);
  return { missing, errors };
}

// 5단계 민감정보 + 6단계 누출 경고 (경로와 코드만 반환)
const SENSITIVE = [
  ['SENSITIVE_EMAIL_LIKE', /[^\s@"]+@[^\s@"]+\.[A-Za-z]{2,}/],
  ['SENSITIVE_KEY_LIKE', /-----BEGIN [A-Z ]*KEY-----|AKIA[0-9A-Z]{12}|ghp_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{20}/],
];
const PUBLIC_TEXT = (p) => walk({ scenario: { title: p.scenario.title, summary: p.scenario.summary }, public: p.public })
  .filter(([, v]) => v);
function warnings(p) {
  const w = [];
  for (const [pth, v] of walk(p)) for (const [code, re] of SENSITIVE) if (re.test(v)) w.push({ code, path: pth });
  const rc = p.private && p.private.root_cause;
  if (rc) {
    const t = rc.split(/\s+/); const pairs = t.slice(0, -1).map((x, i) => `${x} ${t[i + 1]}`.replace(/[을를이가은는의]$/, ''));
    for (const [pth, v] of PUBLIC_TEXT(p)) if (pairs.some((pr) => v.includes(pr))) w.push({ code: 'ANSWER_LEAK_SUSPECTED', path: pth });
  }
  return w;
}

// 7·8단계 저장소 모형 (기획서 3.4·3.5, 규격 1.4)
function makeStore() { return { versions: [] }; }
function stateFor(p, flags) {
  const { missing, errors } = consistency(p);
  if (missing.length || errors.length || flags.conflict || flags.dupSameId) return 'draft';
  return 'pending_review';
}
function approvable(store, v) {
  return v.status === 'pending_review' && !v.conflict && !v.dupOtherId && warnings(v.pkg).length === 0;
}
function importPkg(store, pkg) {
  const fp = fingerprint(pkg); const id = pkg.scenario.id;
  const same = store.versions.filter((v) => v.id === id);
  const exact = same.find((v) => v.fp === fp);
  if (exact) return { result: 'existing', v: exact };
  const latest = same.length ? Math.max(...same.map((v) => v.version)) : 0;
  const conflict = same.length > 0 && pkg.scenario.base_version !== latest;
  const dupOtherId = store.versions.some((v) => v.id !== id && v.fp === fp);
  const v = { id, version: latest + 1, fp, pkg, conflict, dupOtherId, dupSameId: false };
  v.status = stateFor(pkg, v);
  store.versions.push(v);
  return { result: v.status, v };
}
// 재검증: 새 버전을 만들지 않고 자기 버전만 비교에서 제외
function revalidate(store, v, { resolveConflict = false } = {}) {
  if (resolveConflict) {
    const latest = Math.max(...store.versions.filter((x) => x.id === v.id && x !== v).map((x) => x.version));
    v.pkg = clone(v.pkg); v.pkg.scenario.base_version = latest; v.conflict = false;
  }
  const others = store.versions.filter((x) => x !== v);
  v.fp = fingerprint(v.pkg);
  v.dupSameId = others.some((x) => x.id === v.id && x.fp === v.fp);
  v.dupOtherId = others.some((x) => x.id !== v.id && x.fp === v.fp);
  v.status = stateFor(v.pkg, v);
  return v.status;
}

// 보고서 모형: 경로·코드만
function buildReport(pkg, res) {
  const { missing, errors } = consistency(pkg);
  const w = warnings(pkg);
  return {
    schema_version: 'import-report/0.1',
    package: { scenario_id: pkg.scenario.id, version_assigned: res.v.version, base_version: pkg.scenario.base_version ?? null },
    result: res.result, missing,
    issues: [...errors.map((e) => ({ code: e.split(' ')[0], path: e.startsWith('/') ? e : '/private' })), ...w.map((x) => ({ code: x.code, path: x.path }))],
    external_share: { original_package: w.length ? 'blocked' : 'allowed', reason_codes: [...new Set(w.map((x) => x.code))] },
  };
}
const leaksValues = (obj, pkg) => {
  const s = JSON.stringify(obj);
  return walk(pkg).filter(([p, v]) => v.length >= 4 && p !== '/scenario/id' && p !== '/schema_version' && !/^\/provenance/.test(p))
    .filter(([, v]) => s.includes(v)).map(([p]) => p);
};

// 전달용 사본 (규격 5절)
function makeShareCopy(pkg, confirmed) {
  const w = warnings(pkg);
  if (w.some((x) => x.path === '/scenario/id')) return { stop: 'ID_NOT_REMOVABLE' };
  const copy = clone(pkg);
  for (const { path: p } of w) {
    const keys = p.split('/').slice(1); let o = copy;
    keys.slice(0, -1).forEach((k) => { o = o[k]; });
    o[keys[keys.length - 1]] = '[REMOVED]';
  }
  if (warnings(copy).length) return { stop: 'WARNINGS_REMAIN' };
  if (!confirmed) return { stop: 'NOT_CONFIRMED' };
  return { file: copy, removed: w.map((x) => x.path) };
}

// 학습 응답 모형과 출처 검사 (기획서 3.7)
const norm = (s) => s.trim().replace(/\s+/g, ' ');
function terminal(pkg, state, input) {
  const cmd = norm(input);
  const o = pkg.private.observations.find((x) => x.state === state && x.command === cmd);
  if (o) return { command: cmd, output: o.output, result: 'ok' };
  const r = pkg.private.recovery_rules.find((x) => x.from.includes(state) && x.command === cmd);
  if (r) return { command: cmd, output: r.output, result: 'state_changed' };
  return { command: cmd, output: '지원하지 않는 명령입니다.', result: 'unsupported' };
}
function checkTerminalResponse(pkg, ctx, resp) {
  const allowed = new Set(['command', 'output', 'result', ...(ctx.hintRequested ? ['hint_level', 'hint_text'] : [])]);
  const errs = [];
  for (const k of Object.keys(resp)) if (!allowed.has(k)) errs.push(`FIELD_NOT_ALLOWED ${k}`);
  if (resp.command !== norm(ctx.input)) errs.push('COMMAND_NOT_ECHO');
  const expect = terminal(pkg, ctx.state, ctx.input);
  if (resp.output !== expect.output) errs.push('OUTPUT_SOURCE');
  if (ctx.hintRequested && resp.hint_text !== pkg.private.hints[ctx.hintRequested]) errs.push('HINT_SOURCE');
  const rest = Object.fromEntries(Object.entries(resp).filter(([k]) => !allowed.has(k)));
  const restStr = JSON.stringify(rest);
  for (const [, v] of walk(pkg.private)) if (v.length >= 8 && restStr.includes(v)) errs.push('PRIVATE_IN_REST');
  return errs;
}

// ---------- 1. 정상 예시 ----------
const c06 = consistency(EX06);
check(c06.missing.length === 0 && c06.errors.length === 0, 'EX-06 일관성 오류 0');
check(warnings(EX06).length === 0, 'EX-06 민감정보·누출 경고 0');
check(EX06.private.observations.length === 8 && EX06.private.recovery_rules.length === 2, 'EX-06 관측 8 / 복구 2');
const c07 = consistency(EX07);
check(JSON.stringify(c07.missing) === JSON.stringify(REP.missing), 'EX-07 빠진 항목 7개 = 예시 보고서 missing');

// ---------- 2. 1차 P1 회귀 ----------
let m = clone(EX06); m.private.observations = m.private.observations.filter((o) => o.id !== 'o5'); m.private.verification.observation_ids = ['o3'];
check(consistency(m).errors.length > 0, '1차 F7 복구 뒤 p95 관측 제거 → 오류');
m = clone(EX06); delete m.private.rubric['복구 검증'];
check(consistency(m).errors.some((e) => e.includes('복구 검증')), '1차 F8 개념 통째 삭제 → 오류');
m = clone(EX06); delete m.private.rubric['안전한 복구'].L0;
check(consistency(m).errors.some((e) => e.includes('L0')), '1차 F8 L0 삭제 → 오류');
m = clone(EX06); m.private.recovery_rules[0].to = 's9';
check(consistency(m).errors.length > 0, '1차 F6 없는 상태 s9 → 오류');
{
  const st = makeStore(); importPkg(st, EX06);
  const e08 = clone(EX06); e08.scenario.id = 'EX-08';
  const r = importPkg(st, e08);
  check(r.v.dupOtherId && !approvable(st, r.v), '1차 F11 ID만 바꾼 파일 → 중복 의심, 승인 불가');
}
let F12;
{
  const st = makeStore();
  importPkg(st, EX06); // v1
  const v2 = clone(EX06); v2.scenario.base_version = 1; v2.public.incident.impact += ' (v2)';
  importPkg(st, v2); // v2
  const v3 = clone(EX06); v3.scenario.base_version = 1; v3.public.incident.impact += ' (v3)';
  const r = importPkg(st, v3);
  check(r.v.version === 3 && r.v.conflict && r.result === 'draft', '1차 F12 오래된 기준 → v3 초안+충돌, 검수 대기 아님');
  F12 = { st, v3: r.v, v2pkg: v2 };
}
{
  const st = makeStore(); const r = importPkg(st, EX07); r.v.status = 'archived';
  check(revalidate(st, r.v) === 'draft', '1차 F13 EX-07 보관 후 복원 → 초안');
}
check(JSON.stringify(EX06).length > 0 && terminal(EX06, 's0', 'gym pool status orders-api').output === EX06.private.observations[0].output, '1차 AT-12 터미널 출력 = o1');

// ---------- 3. 2차 P1 ----------
// (1) AT-12a 입력 반향과 미요청 힌트 구분
{
  const ctx = { state: 's0', input: '  gym pool  status orders-api ' };
  check(norm(ctx.input) === EX06.private.hints.H3, '2차-1 전제: 입력이 H3 문장과 같은 문자열');
  const resp = terminal(EX06, ctx.state, ctx.input);
  check(checkTerminalResponse(EX06, ctx, resp).length === 0, '2차-1 F17 입력 반향 응답 오탐 없음');
  const bad = { ...resp, hint_text: EX06.private.hints.H3 };
  check(checkTerminalResponse(EX06, ctx, bad).length > 0, '2차-1 F18 미요청 hint_text → 실패');
  const bad2 = { ...resp, command: 'gym jobs list' };
  check(checkTerminalResponse(EX06, ctx, bad2).includes('COMMAND_NOT_ECHO'), '2차-1 입력과 다른 command → 실패');
  const bad3 = { ...resp, output: EX06.private.observations[1].output };
  check(checkTerminalResponse(EX06, ctx, bad3).includes('OUTPUT_SOURCE'), '2차-1 다른 관측 출력 → 실패');
  const ctxH = { ...ctx, hintRequested: 'H2' };
  check(checkTerminalResponse(EX06, ctxH, { ...resp, hint_level: 'H2', hint_text: EX06.private.hints.H2 }).length === 0, '2차-1 AT-12b H2 요청 시 H2만 허용');
  check(checkTerminalResponse(EX06, ctxH, { ...resp, hint_level: 'H2', hint_text: EX06.private.hints.H4 }).includes('HINT_SOURCE'), '2차-1 요청과 다른 힌트 → 실패');
  check(checkTerminalResponse(EX06, ctx, { ...resp, debug: EX06.private.root_cause }).length > 0, '2차-1 허용 밖 필드의 정답 원인 → 실패');
}
// (2) 재검증 자기 제외
{
  const { st, v3 } = F12;
  check(revalidate(st, v3, { resolveConflict: true }) === 'pending_review' && st.versions.length === 3, '2차-2 F19 충돌 재검증 → 검수 대기, 새 버전 0');
  const st2 = makeStore(); importPkg(st2, EX06);
  const v2 = clone(EX06); v2.scenario.base_version = 1; v2.public.incident.impact += ' (v2)'; importPkg(st2, v2);
  const v3b = clone(v2); v3b.scenario.base_version = 1; v3b.public.incident.impact += ' tmp';
  const r = importPkg(st2, v3b); r.v.pkg.public.incident.impact = v2.public.incident.impact; // 내용이 v2와 같아진 경우
  check(revalidate(st2, r.v, { resolveConflict: true }) === 'draft' && r.v.dupSameId, '2차-2 F20 다른 버전과 같은 내용 → 초안+중복');
  const st3 = makeStore(); const a = importPkg(st3, EX06); a.v.status = 'archived';
  check(revalidate(st3, a.v) === 'pending_review', '2차-2 F21 EX-06 v1 복원 → 자기 비교 제외로 검수 대기');
  const e08 = clone(EX06); e08.scenario.id = 'EX-08'; importPkg(st3, e08);
  revalidate(st3, a.v);
  check(a.v.dupOtherId && !approvable(st3, a.v), '2차-2 F21 같은 내용 EX-08 존재 → 중복 의심, 승인 불가');
}
// (3) 요약의 약점 ↔ 복습 과제 대응 (AT-19)
{
  const ids = new Map(SUM.review_tasks.map((t) => [t.id, t]));
  const weakOk = SUM.weak_concepts.every((w) => ids.has(w.review_task_id) && ids.get(w.review_task_id).concept === w.concept && ids.get(w.review_task_id).source === w.evidence);
  check(weakOk, '2차-3 모든 약한 개념이 같은 개념·근거의 복습 과제를 가리킴');
  const weakFromAttempts = SUM.attempts.flatMap((a) => a.concepts.filter((c) => c.level === '미평가' || c.level === 'L0' || c.level === 'L1').map((c) => c.concept));
  check(weakFromAttempts.every((c) => SUM.review_tasks.some((t) => t.concept === c)) && SUM.review_tasks.length === 2, '2차-3 시도의 약한 개념 2개 모두 복습 과제 존재');
  const broken = clone(SUM); broken.review_tasks = broken.review_tasks.filter((t) => t.id !== 'RT-0002');
  const ids2 = new Set(broken.review_tasks.map((t) => t.id));
  check(!broken.weak_concepts.every((w) => ids2.has(w.review_task_id)), '2차-3 반례: RT-0002 누락 → 검출');
  check(EX06.scenario.concepts.join() === SUM.attempts[0].concepts.map((c) => c.concept).sort((a, b) => EX06.scenario.concepts.indexOf(a) - EX06.scenario.concepts.indexOf(b)).join(), '2차-3 요약 개념 = EX-06 개념');
  check(JSON.stringify(SUM.request.parent_public.symptoms) === JSON.stringify(EX06.public.incident.symptoms) && SUM.request.parent_public.title === EX06.scenario.title, '2차-3 parent_public은 EX-06 공개 값');
  check(leaksValues(SUM, { private: EX06.private }).length === 0, '2차-3 요약에 EX-06 서버 전용 값 0');
}
// (4) 새 대화 완결성 (AT-25)
{
  const spec = read(`${KIT}/package-spec.md`); const prompts = read(`${KIT}/gpt-prompts.md`);
  for (const h of ['### 1.1 필드', '### 1.2 출력 규칙', '### 1.3 품질 규칙', '## 2. 가져오기 오류 보고서', '## 3. 학습 결과 요약', '## 5. 외부 전달 관문'])
    check(spec.includes(h), `2차-4 공통 참조자료에 "${h}"`);
  for (const sub of ['private.observations[]', 'private.recovery_rules[]', 'private.verification', 'private.rubric', '"[REMOVED]"', '외부 GPT가 읽는 법'])
    check(spec.includes(sub), `2차-4 공통 참조자료에 하위 구조/규칙 "${sub}"`);
  check((spec.match(/^\d+\. \*\*/gm) || []).length >= 10, '2차-4 품질 규칙 10개 이상');
  const blocks = [...prompts.matchAll(/```text\n([\s\S]*?)\n```/g)].map((x) => x[1]);
  check(blocks.length === 3, '2차-4 요청문 코드 블록 3개');
  for (const b of blocks) {
    check(b.includes('package-spec.md') && /첨부 1/.test(b), `2차-4 ${b.match(/SL-PROMPT-\w+/)[0]} 공통 참조자료 첨부 명시`);
    check(!/SL-PROMPT-AUTHOR v1과 같다|이전 대화/.test(b), `2차-4 ${b.match(/SL-PROMPT-\w+/)[0]} 다른 요청문·이전 대화 의존 없음`);
  }
  check(/부모 정답 원인은 요약에 없/.test(blocks[2]) && /PARENT_CAUSE_SIMILAR/.test(read('docs/product/scenario-pipeline.md')), '2차-4 같은 원인 회피 한계와 로컬 검수 명시');
  check(!('root_cause' in SUM.request) && !JSON.stringify(SUM).includes(EX06.private.root_cause), '2차-4 요약에 부모 정답 원인 없음');
}
// (5) 민감정보·누출 경고 시 보고서 인용 금지와 전달 관문
{
  const e = clone(EX07); e.scenario.title = '인증서 갱신 실패 경보 ops@shop.example';
  const st = makeStore(); const r = importPkg(st, e); const rep = buildReport(e, r);
  check(rep.issues.some((i) => i.code === 'SENSITIVE_EMAIL_LIKE' && i.path === '/scenario/title'), '2차-5 F22 초안 title 이메일 → 민감정보 경고');
  check(leaksValues(rep, e).length === 0, '2차-5 F22 보고서에 패키지 값 인용 0 (제목·이메일 포함)');
  check(rep.external_share.original_package === 'blocked', '2차-5 F22 원본 전달 차단');
  const leak = clone(EX06); leak.public.incident.symptoms[0] = '배치 작업이 연결 풀을 잡고 있다.';
  const rl = buildReport(leak, importPkg(makeStore(), leak));
  check(rl.issues.some((i) => i.code === 'ANSWER_LEAK_SUSPECTED') && leaksValues(rl, leak).length === 0 && rl.external_share.original_package === 'blocked', '2차-5 F23 누출 경고, 보고서 인용 0, 전달 차단');
  check(makeShareCopy(e, false).stop === 'NOT_CONFIRMED', '2차-5 F24 확인 전 사본 없음');
  const sc = makeShareCopy(e, true);
  check(sc.file && sc.file.scenario.title === '[REMOVED]' && warnings(sc.file).length === 0, '2차-5 F24 제거 → 재검사 경고 0 → 확인 후 사본');
  const scl = makeShareCopy(leak, true);
  check(scl.file && scl.file.public.incident.symptoms[0] === '[REMOVED]' && JSON.stringify(scl.removed) === '["/public/incident/symptoms/0"]', '2차-5 누출 사본: 정답을 열지 않고 경고 경로만 제거');
  const idBad = clone(EX07); idBad.scenario.id = 'a@b.example';
  check(makeShareCopy(idBad, true).stop === 'ID_NOT_REMOVABLE', '2차-5 F25 지울 수 없는 경로 → 중단');
  check(leaksValues(REP, EX07).length === 0 && leaksValues(REPB, EX07).length === 0, '2차-5 예시 보고서 2개에 EX-07 값 인용 0');
  check(REPB.external_share.original_package === 'blocked' && REPB.approval_blocked_by.length === 2, '2차-5 차단 예시 보고서 형식');
  check(!('title' in REP.package) && !('title' in REPB.package), '2차-5 보고서 package에 title 없음');
}

// ---------- 4. 링크·비밀 패턴 ----------
const MDS = ['PRODUCT.md', 'docs/product/scenario-pipeline.md', `${KIT}/package-spec.md`, `${KIT}/gpt-prompts.md`];
for (const f of MDS) {
  const t = read(f);
  for (const mm of t.matchAll(/\]\(([^)\s]+)\)/g)) {
    const l = mm[1];
    if (/^https?:/.test(l)) { check(/^https:\/\/github\.com\/SuperSon7\/Study-Lab\/issues\/\d+$/.test(l), `외부 링크는 저장소 Issue만: ${f} ${l}`); continue; }
    if (l.startsWith('#')) continue;
    check(fs.existsSync(path.join(ROOT, path.dirname(f), l.split('#')[0])), `링크 ${f} -> ${l}`);
  }
  const noExample = t.replace(/[^\s@`(]+@[^\s@`)]+\.example/g, '');
  check(!SENSITIVE.some(([, re]) => re.test(noExample)), `비밀·이메일 패턴 없음 ${f}`);
}
for (const [f, j] of Object.entries(J)) check(warnings(j).length === 0 || f.startsWith('import-report'), `예시 ${f} 민감정보 없음`);

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
