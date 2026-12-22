# 가져오기·내보내기 규격 (scenario-kit 0.1)

[기획서](../scenario-pipeline.md)의 계약을 외부 GPT와 주고받을 파일 단위로 정리한 재사용 문서다. 상태: **[제안]**(Issue [#7](https://github.com/SuperSon7/Study-Lab/issues/7)). 모든 예시는 공개 가능한 가상 사례다.

| 파일 | 방향 | `schema_version` | 예시 |
|---|---|---|---|
| 시나리오 패키지 | 외부 GPT → Study Lab (가져오기) | `scenario-package/0.1` | [완전한 EX-06](examples/scenario-package.EX-06.json) · [불완전한 EX-07](examples/scenario-package.EX-07.draft.json) |
| 가져오기 오류 보고서 | Study Lab → 사용자 → 외부 GPT (내보내기) | `import-report/0.1` | [EX-07 보고서](examples/import-report.EX-07.json) |
| 학습 결과 요약 | Study Lab → 사용자 확인 → 외부 GPT (내보내기) | `learning-summary/0.1` | [요약 예시](examples/learning-summary.example.json) |

- 세 파일 모두 UTF-8 JSON 한 개다. 주석·후행 쉼표·중복 키를 허용하지 않는다.
- **자동 업로드·자동 전송은 없다.** 사용자가 파일을 내려받아 직접 GPT 대화에 첨부하거나, GPT가 만든 파일을 직접 Study Lab에 올린다. 자동 연동이 된다고 가정하지 않는다.
- 문제를 만들고 고치고 변형하는 일은 외부 GPT가 한다. Study Lab은 문제를 만들거나 보강하지 않는다.

## 1. 시나리오 패키지 (`scenario-package/0.1`)

### 1.1 필드

| 경로 | 공개 | 필수 | 규칙 |
|---|---|---|---|
| `schema_version` | 서버 | 필수 | `scenario-package/0.1` |
| `scenario.id` | 공개 | 필수 | `^[A-Z]{2,5}-[0-9]{2,4}$` |
| `scenario.base_version` | 서버 | 수정 시 필수 | 이 파일이 고친 버전 번호. 신규면 생략 |
| `scenario.title` | 공개 | 필수 | 1~80자. 원인을 쓰지 않는다 |
| `scenario.summary` | 공개 | 선택 | 1~300자. 원인을 쓰지 않는다 |
| `scenario.tags` | 공개 | 선택 | 영문 소문자 주제어 0~8개 |
| `scenario.concepts` | 공개 | 필수 | 평가 개념 1~8개, 중복 없음 |
| `scenario.difficulty`, `estimated_minutes`, `locale` | 공개 | 선택 | `쉬움/보통/어려움`, 5~90, `ko-KR` |
| `provenance.source_kind` | 서버 | 필수 | `external_gpt` 또는 `self_written_file` |
| `provenance.source_label` | 서버 | 선택 | 1~80자. URL·개인 링크 금지 |
| `provenance.authored_at` | 서버 | 선택 | ISO 8601 |
| `provenance.generation` | 서버 | 선택 | `tool`, `model`(사용자 기입 문자열), `prompt_ref`(예: `SL-PROMPT-AUTHOR`), `prompt_version` |
| `provenance.parent` | 서버 | 변형이면 필수 | `{ "scenario_id", "version" }`. 부모는 이미 가져온 시나리오여야 한다 |
| `provenance.request_ref` | 서버 | 선택 | 근거가 된 학습 결과 요약 ID(예: `LS-0001`) |
| `public.incident` | **공개** | 필수 | `symptoms`(1~8개 필수), `alerts`, `impact`, `started_at` |
| `public.first_question` | **공개** | 선택 | 멘토 첫 질문 |
| `private.root_cause` | **서버 전용** | 사용 가능 전 필수 | 정답 원인 |
| `private.states` | **서버 전용** | 사용 가능 전 필수 | `initial`, `list` |
| `private.observations[]` | **서버 전용** | 사용 가능 전 필수 | `id`, `state`, `command`, `output` |
| `private.recovery_rules[]` | **서버 전용** | 사용 가능 전 필수 | `id`, `from[]`, `command`, `to`, `safety`(`safe`/`unsafe`), `output`, `note` |
| `private.verification` | **서버 전용** | 사용 가능 전 필수 | `state`, `observation_ids[]`, `expect` |
| `private.hints` | **서버 전용** | 사용 가능 전 필수 | `H1`~`H4` 각 1개 |
| `private.rubric` | **서버 전용** | 사용 가능 전 필수 | `scenario.concepts`의 **모든 개념 × L0·L1·L2** 문장 |

- 위에 없는 필드는 거부한다. `scenario.version`과 `provenance.history`는 서버가 정하므로 입력에 있으면 무시하고 경고한다.
- L3(실제 환경 검증)과 L4(지연 변형 확인)는 #4 규칙이 정하므로 루브릭에 쓰지 않는다. 공통 기준 상속은 없다. 개념마다 세 수준을 모두 쓴다.

### 1.2 작성 규칙 (GPT 요청문에 그대로 들어간다)

1. 한 상태에서 정의한 관측 명령은 `states.list`의 **모든 상태**에서 정의한다(상태가 바뀐 뒤에도 같은 명령에 일관된 출력, #4).
2. 같은 (상태, 명령) 쌍은 관측 1개뿐이다.
3. 검증 관측은 증상에 쓴 지표를 복구 뒤 상태에서 다시 보여 준다(예: 증상이 p95면 복구 뒤 p95 관측이 있어야 한다).
4. 반증 관측을 설계할 수 있도록, 대표적인 오답 가설 1개 이상을 버릴 수 있는 관측을 넣는다.
5. `safe` 복구 규칙으로 시작 상태에서 검증 상태에 닿을 수 있다.
6. 실제 회사·도메인·IP·계정·키를 쓰지 않는다. 도메인은 `*.example`만 쓴다.

### 1.3 내용 지문과 식별자

- 내용 지문 = `scenario`에서 `id`·`version`·`base_version`을 뺀 나머지 + `public` + `private`를 키 정렬·공백 정규화한 JSON의 SHA-256. `provenance`는 넣지 않는다.
- 식별자 비교(같은 ID인가)와 내용 비교(같은 지문인가)는 따로 한다. 그래서 ID만 바꾼 파일도 "다른 ID·같은 내용"으로 잡힌다.

## 2. 가져오기 오류 보고서 (`import-report/0.1`)

| 필드 | 규칙 |
|---|---|
| `report_id`, `created_on` | 날짜만(분 단위 시각 없음) |
| `package` | `scenario_id`, `title`, `version_assigned`, `base_version` |
| `result` | `rejected` / `draft` / `pending_review` / `existing`(같은 지문 재가져오기) |
| `stages[]` | 검증 1~8단계별 `pass` / `fail` / `incomplete` / `draft` / `conflict` / `not_run` |
| `missing[]` | 빠진 필드의 JSON 경로만 |
| `issues[]` | `code`, `path`, `severity`(`error`/`warning`/`info`), `message` |
| `answer_safety` | 고정 문구 |

**답 노출 금지 규칙**: `message`는 규칙 문장만 쓰고 `private` 값(원인, 출력, 힌트, 루브릭 문장)을 인용하지 않는다. 오류 위치는 경로와 ID(`o3`, `r1`)로만 가리킨다. 공개 필드 값은 인용할 수 있다.

## 3. 학습 결과 요약 (`learning-summary/0.1`)

| 필드 | 기본 포함 | 규칙 |
|---|---|---|
| `period`, `created_on` | O | 날짜만 |
| `attempts[]` | O | 시나리오 ID·버전·태그·상태·최고 힌트·독립 해결 여부·정답 열람 이력·개념별 레벨과 근거 종류 |
| `weak_concepts[]` | O | 개념, 최근 레벨, 이유(근거 없음/도움 받음/L0) |
| `review_tasks[]` | O | 개념, 출처 `EX-06 v1`, 상태 |
| `past_topics[]` | O | 지금까지 가져온 시나리오의 태그(중복 출제 회피용) |
| `request` | O | `kind`(`new`/`variant`), `parent`, `target_concepts`, `avoid_same_root_cause`, `count` |
| `excluded_by_default[]` | O | 빠진 항목을 명시 |
| 답변 원문·명령 원문·메모 | **X** | 사용자가 미리보기에서 항목별로 켤 때만 포함 [미정: 켜는 기능 자체를 둘지] |
| 정답 원인·서버 전용 규칙·개인 식별 정보 | **X** | 켤 수 없다 |

- `answer_exposure`: `unknown`(기본, 파일·대화에서 봤는지 모름), `self_reported`(사용자가 봤다고 표시), `viewed_in_app`(Study Lab 출제자 모드에서 서버 전용 값을 펼침). "보지 않음"을 확인하는 값은 없다.
- 내보내기 전에 미리보기 화면에서 사용자가 내용을 확인하고 직접 내려받는다. 자동 전송은 없다.

## 4. 버전 호환

- Study Lab은 지원 목록에 없는 `schema_version`을 거부하고 지원 목록을 보고서에 적는다.
- 필드를 추가·변경하면 `0.x`를 올리고 이 문서와 [GPT 요청문](gpt-prompts.md)을 함께 고친다.
