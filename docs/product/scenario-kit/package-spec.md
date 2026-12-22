# 가져오기·내보내기 규격 (scenario-kit 0.1) — 공통 참조자료

이 파일 하나가 Study Lab과 외부 GPT가 함께 보는 **공통 참조자료**다. 외부 GPT에 요청할 때는 [요청문](gpt-prompts.md)과 함께 **이 파일을 그대로 첨부**한다. 새 대화에서도 이 파일과 요청문, 요청문에 적힌 입력 파일만으로 형식과 품질 규칙을 모두 알 수 있게 쓴다. 상태: **[제안]**(Issue #7). 모든 예시는 공개 가능한 가상 사례다.

| 파일 | 방향 | `schema_version` | 저장소 예시 |
|---|---|---|---|
| 시나리오 패키지 | 외부 GPT → Study Lab | `scenario-package/0.1` | `examples/scenario-package.EX-06.json`(완전), `examples/scenario-package.EX-07.draft.json`(불완전) |
| 가져오기 오류 보고서 | Study Lab → 사용자 → 외부 GPT | `import-report/0.1` | `examples/import-report.EX-07.json`(전달 허용), `examples/import-report.EX-07-blocked.json`(전달 차단) |
| 학습 결과 요약 | Study Lab → 사용자 확인 → 외부 GPT | `learning-summary/0.1` | `examples/learning-summary.example.json` |

- 세 파일 모두 UTF-8 JSON 한 개다. 주석·후행 쉼표·중복 키를 허용하지 않는다.
- **자동 업로드·자동 전송은 없다.** 사용자가 직접 파일을 옮긴다.
- 문제를 만들고 고치고 변형하는 일은 외부 GPT가 한다. Study Lab은 문제 내용을 만들거나 채우지 않는다(값을 지우는 전달용 사본만 만든다, 5절).

## 1. 시나리오 패키지 (`scenario-package/0.1`)

### 1.1 필드

| 경로 | 공개 | 필수 | 규칙 |
|---|---|---|---|
| `schema_version` | 서버 | 필수 | `"scenario-package/0.1"` |
| `scenario.id` | 공개 | 필수 | `^[A-Z]{2,5}-[0-9]{2,4}$`. 정하지 않았으면 `EX-`로 시작 |
| `scenario.base_version` | 서버 | 수정 시 필수 | 이 파일이 고친 버전 번호(정수). 신규면 생략 |
| `scenario.title` | 공개 | 필수 | 1~80자. 원인을 쓰지 않는다 |
| `scenario.summary` | 공개 | 선택 | 1~300자. 원인을 쓰지 않는다 |
| `scenario.tags` | 공개 | 선택 | 영문 소문자 주제어 0~8개 |
| `scenario.concepts` | 공개 | 필수 | 평가 개념(한국어 명사구) 1~8개, 중복 없음 |
| `scenario.difficulty` | 공개 | 선택 | `쉬움` / `보통` / `어려움` |
| `scenario.estimated_minutes` | 공개 | 선택 | 5~90 정수 |
| `scenario.locale` | 공개 | 선택 | `ko-KR` |
| `provenance.source_kind` | 서버 | 필수 | `external_gpt` 또는 `self_written_file` |
| `provenance.source_label` | 서버 | 선택 | 1~80자. URL·개인 링크 금지 |
| `provenance.authored_at` | 서버 | 선택 | ISO 8601 |
| `provenance.generation` | 서버 | 선택 | `{ "tool", "model", "prompt_ref", "prompt_version" }`. `model`은 자유 문자열 |
| `provenance.parent` | 서버 | 변형이면 필수 | `{ "scenario_id", "version" }` |
| `provenance.request_ref` | 서버 | 선택 | 근거가 된 학습 결과 요약 ID(예: `LS-0001`) |
| `public.incident.started_at` | **공개** | 선택 | ISO 8601 |
| `public.incident.symptoms` | **공개** | 필수 | 관측 가능한 증상 문장 1~8개. 원인을 쓰지 않는다 |
| `public.incident.alerts` | **공개** | 선택 | `[{ "name", "threshold", "unit", "fired_at" }]`. `name`에 지표 낱말(예: `p95`) |
| `public.incident.impact` | **공개** | 선택 | 영향 범위 문장 |
| `public.first_question` | **공개** | 선택 | 정답을 암시하지 않는 멘토 첫 질문 1개 |
| `private.root_cause` | **서버 전용** | 사용 가능 전 필수 | 정답 원인 문장 |
| `private.states` | **서버 전용** | 사용 가능 전 필수 | `{ "initial": "s0", "list": ["s0", "s1", …] }` |
| `private.observations[]` | **서버 전용** | 사용 가능 전 필수 | `{ "id": "o1", "state": "s0", "command": "가상 명령 문자열", "output": "출력 문자열" }` |
| `private.recovery_rules[]` | **서버 전용** | 사용 가능 전 필수 | `{ "id": "r1", "from": ["s0"], "command", "to": "s1", "safety": "safe" 또는 "unsafe", "output", "note"(선택) }` |
| `private.verification` | **서버 전용** | 사용 가능 전 필수 | `{ "state": "s1", "observation_ids": ["o3", …], "expect": "기대 문장" }` |
| `private.hints` | **서버 전용** | 사용 가능 전 필수 | `{ "H1": 방향, "H2": 관측 대상, "H3": 명령, "H4": 설명 }` 각 문장 1개 |
| `private.rubric` | **서버 전용** | 사용 가능 전 필수 | `{ "<개념>": { "L0": 문장, "L1": 문장, "L2": 문장 } }` — `scenario.concepts`의 **모든 개념 × L0·L1·L2** |

- 위에 없는 필드는 거부한다. `scenario.version`과 `provenance.history`는 서버가 정하므로 입력에 있으면 무시하고 경고한다.
- L3(실제 환경 검증)과 L4(지연 변형 확인)는 Study Lab 평가 규칙이 정하므로 루브릭에 쓰지 않는다. 공통 기준 상속은 없다.
- 값 `"[REMOVED]"`는 전달용 사본에서 Study Lab이 지운 자리다(5절). 외부 GPT는 이 자리를 새 가상 값으로 채워 돌려준다. 이 값이 남은 패키지는 4단계에서 거부된다.

### 1.2 출력 규칙 (외부 GPT)

1. 대화창에는 "파일을 만들었습니다"와 파일 이름 외에 아무 내용도 쓰지 않는다. 증상·원인·명령·출력·힌트·루브릭을 대화에 쓰지 않는다.
2. 파일을 만들 수 있으면 `<시나리오ID>.scenario.json` 파일로 준다. 만들 수 없으면 설명 없이 ```` ```json ```` 코드 블록 1개만 준다.
3. 엄격한 JSON(UTF-8, 주석·후행 쉼표 금지)이다.

### 1.3 품질 규칙 (외부 GPT 작성 기준 = Study Lab 6단계 검사)

1. **상태 참조**: 모든 `state`, `from`, `to`, `verification.state`, `states.initial`은 `states.list` 안에 있다.
2. **결정성**: 같은 (상태, 명령) 쌍의 관측은 1개뿐이다. 한 상태에서 정의한 관측 명령은 **모든 상태**에서 출력이 있다.
3. **검증 가능성**: `verification.observation_ids`의 관측은 모두 `verification.state`의 관측이다. 경보 `name`의 지표 낱말(예: `p95`)이 검증 관측 출력 중 하나에 나온다.
4. **반증 가능성**: 그럴듯한 오답 가설 1개 이상을 버릴 수 있는 관측이 있다.
5. **복구 경로**: `safe` 복구 규칙만으로 시작 상태에서 검증 상태에 갈 수 있다. 위험하지만 그럴듯한 `unsafe` 규칙을 하나 넣는다.
6. **힌트**: H1~H4가 모두 있다. H3는 명령 문자열이어도 된다.
7. **루브릭 완전성**: `concepts`의 모든 개념에 L0·L1·L2가 있다. L1은 "힌트를 받은 뒤 수행", L2는 "힌트 없이 설명·예측"이 드러난다. `concepts` 밖의 키는 없다.
8. **누출 금지**: 공개 문장(`title`, `summary`, `symptoms`, `impact`, `first_question`)에 정답 원인의 핵심 낱말을 쓰지 않는다.
9. **가상 데이터**: 실제 회사·도메인·IP·이메일·계정·키를 쓰지 않는다. 도메인은 `*.example`, 이메일이 필요하면 쓰지 않는다.
10. **안전한 텍스트**: 명령은 가상 CLI 문자열일 뿐 실행되지 않는다. 출력에 HTML·링크·스크립트를 넣지 않는다.

### 1.4 내용 지문과 식별자 (Study Lab)

- 내용 지문 = `scenario`에서 `id`·`version`·`base_version`을 뺀 나머지 + `public` + `private`를 키 정렬한 JSON의 SHA-256. `provenance`는 넣지 않는다.
- 식별자 비교(같은 ID인가)와 내용 비교(같은 지문인가)는 따로 한다. ID만 바꾼 파일도 "다른 ID·같은 내용"으로 잡힌다.
- **재검증**(충돌 해소, 보관 복원)은 새 가져오기가 아니다. 비교 대상에서 **재검증하는 그 버전 자신만** 뺀다. 같은 ID의 다른 버전이나 다른 ID와 지문이 같으면 중복으로 남긴다.

## 2. 가져오기 오류 보고서 (`import-report/0.1`)

| 필드 | 규칙 |
|---|---|
| `report_id`, `created_on` | 날짜만(분 단위 시각 없음) |
| `package` | `scenario_id`, `version_assigned`, `base_version`. 제목 등 다른 값은 싣지 않는다 |
| `result` | `rejected` / `draft` / `pending_review` / `existing` |
| `stages[]` | 1~8단계별 `pass` / `fail` / `warning` / `incomplete` / `draft` / `pending_review` / `conflict` / `not_run` |
| `missing[]` | 빠진 필드의 JSON 경로 |
| `issues[]` | `code`, `path`, `severity`(`error`/`warning`/`info`), `message`(규칙 문장) |
| `approval_blocked_by[]` | 승인을 막는 경고 코드(있을 때) |
| `external_share` | `original_package`(`allowed`/`blocked`), `reason_codes[]`, `note` |
| `answer_safety` | 고정 문구 |

**인용 금지 규칙**: 보고서는 공개·서버 전용을 가리지 않고 **어떤 필드 값도 인용하지 않는다.** 위치는 JSON 경로와 ID(`o3`, `r1`)로만, 내용은 코드와 규칙 문장으로만 쓴다. 민감정보·누출 경고가 붙은 값은 특히 싣지 않는다.

**외부 GPT가 읽는 법**: `missing`의 경로를 1.1 구조대로 채우고, `issues`의 `error`·`warning`을 1.3 규칙대로 고친다. 경로가 가리키는 원래 값은 첨부된 패키지(원본 또는 전달용 사본)에서 찾는다.

## 3. 학습 결과 요약 (`learning-summary/0.1`)

| 필드 | 규칙 |
|---|---|
| `period`, `created_on` | 날짜만 |
| `excluded_by_default[]` | 빠진 항목 명시 |
| `attempts[]` | 시나리오 ID·버전·태그·상태·최고 힌트·독립 해결 여부·정답 열람 이력·개념별 레벨·근거 종류·힌트 |
| `weak_concepts[]` | 개념, 최근 레벨, 이유, 근거(`EX-06 v1 시도 1`), `review_task_id` |
| `review_tasks[]` | `id`, 개념, 출처, 상태. **기간 안 평가에서 생긴 복습 과제를 모두** 싣는다 |
| `past_topics[]` | 가져온 시나리오 태그(중복 주제 회피용) |
| `request` | `kind`(`new`/`variant`), `parent`, `parent_public`(부모의 공개 제목·태그·증상), `target_concepts`, `avoid_same_root_cause`, `root_cause_note`, `count` |
| `external_share` | `status`, `scan`(5절 검사 결과), `confirmed_by_user` |

- 기본 제외: 정답 원인, 서버 전용 규칙, 답변·명령 원문, 메모, 개인 식별 정보, 분 단위 시각. 정답·서버 전용·개인 식별 정보는 켤 수 없다. 원문 포함 기능은 [미정].
- `answer_exposure`: `unknown`(기본), `self_reported`, `viewed_in_app`. "보지 않음" 값은 없다.
- 대응 규칙: 모든 `weak_concepts[].review_task_id`는 `review_tasks[].id`에 있고 개념·근거가 같다.

**외부 GPT가 읽는 법**: `weak_concepts`의 개념을 새 문제의 `scenario.concepts`에 넣는다. `variant`면 `parent_public`과 다른 증상 조합을 쓰고 `provenance.parent`에 `request.parent`를 넣는다. 부모 정답 원인은 요약에 없으므로 **같은 원인을 피했는지 GPT도 확인할 수 없다.** 같은 원인 회피는 보장되지 않으며 Study Lab이 가져올 때 서버 안에서 부모의 원인과 비교해 검수 경고로 알린다(로컬 검수).

## 4. 버전 호환

- 지원 목록에 없는 `schema_version`은 거부하고 지원 목록을 보고서에 적는다.
- 필드를 추가·변경하면 `0.x`를 올리고 이 문서와 [요청문](gpt-prompts.md)을 함께 고친다.

## 5. 외부 전달 관문 (원본 패키지·학습 결과 요약)

외부 GPT에 파일을 넘기기 전에 Study Lab은 다음 순서를 지킨다. 자동 전송은 없고 마지막 단계는 항상 사용자의 수동 확인이다.

1. **차단**: 원본 패키지에 민감정보 경고(키·토큰 모양, 이메일 주소 형태, 실제처럼 보이는 공인 IP)나 정답 누출 경고가 하나라도 있으면 보고서 `external_share.original_package = "blocked"`. 학습 결과 요약도 내보내기 직전에 같은 검사를 하고 걸리면 내려받기를 막는다.
2. **제거**: `전달용 사본 만들기`가 경고 경로의 값을 `"[REMOVED]"`로 바꾼 사본을 만든다. 사용자는 값을 보지 않는다. 경고가 서버 전용 경로에 있어도 정답을 열어 볼 필요가 없다. 요약은 경고 항목을 빼고 다시 만든다.
3. **재검사**: 사본에 1~6단계 민감정보·누출 검사를 다시 돌린다. 경고 0이어야 다음 단계로 간다.
4. **명시적 수동 확인**: 사용자가 "지운 경로 목록을 확인했고 이 사본을 직접 전달한다"를 체크해야 내려받기가 열린다. 화면에는 지운 경로만 보이고 값은 보이지 않는다.

**중단 조건** (사본을 만들지 않고 원본 전달도 막는다):
- 1~3단계 실패로 경로를 특정할 수 없는 파일(파싱 불가 등) → 원본을 보내지 말고 `SL-PROMPT-AUTHOR`로 새 문제를 받는다.
- 제거 후 재검사에서 경고가 남는다 → 전달하지 않는다. 기존 버전은 보관한다.
- 경고가 `scenario.id`처럼 지울 수 없는 필수 식별 경로에 있다 → 전달하지 않는다.
- 사용자가 확인을 하지 않는다 → 아무 파일도 만들지 않는다.
