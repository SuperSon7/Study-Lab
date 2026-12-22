# 외부 GPT 요청문과 파일 전달 절차

정기 ChatGPT 훈련에서 그대로 복사해 쓰는 한국어 요청문이다. 상태: **[제안]**(Issue [#7](https://github.com/SuperSon7/Study-Lab/issues/7)). 규격은 [가져오기·내보내기 규격](package-spec.md)을 따른다. 문제를 만들고 고치고 변형하는 일은 외부 GPT가 하고, Study Lab은 받은 파일을 검증·관리하고 연습·평가·복습을 맡는다.

| ID | 용도 | 첨부할 파일 |
|---|---|---|
| `SL-PROMPT-AUTHOR` v1 | 새 문제 출제 | 없음(또는 [규격](package-spec.md)) |
| `SL-PROMPT-FIX` v1 | 가져오기 오류 수정 | 원래 패키지 파일 + [오류 보고서](examples/import-report.EX-07.json) 형식 파일 |
| `SL-PROMPT-NEXT` v1 | 학습 결과 기반 후속 출제·변형 | [학습 결과 요약](examples/learning-summary.example.json) 형식 파일 |

패키지의 `provenance.generation.prompt_ref`와 `prompt_version`에 위 ID와 버전을 적게 한다.

## 1. 답을 보지 않는 파일 전달 절차

1. 요청문을 붙여 넣는다. 요청문은 "대화창에 내용을 쓰지 말고 파일로만 달라"고 요구한다.
2. GPT가 파일을 만들 수 있는 대화라면 결과 파일을 **열지 않고** 내려받는다. 파일 이름은 `<시나리오ID>.scenario.json`.
3. Study Lab 가져오기 화면에서 그 파일을 올린다. 화면은 공개 필드와 검증 결과(단계별 통과, 오류 경로, 빠진 항목 이름)만 보여 준다.
4. 결과가 `초안`이면 오류 보고서를 내려받아 `SL-PROMPT-FIX`와 함께 GPT에 첨부한다(3절). 보고서에는 정답이 없다.
5. 결과가 `검수 대기`면 검수 화면에서 서버 전용 값을 펼치지 않고 검증 결과만 보고 승인할 수 있다 [제안].

### 한계 (숨기지 않는다)

- 내려받은 JSON 파일은 사용자가 언제든 열 수 있다. Study Lab은 서비스 밖에서 파일이나 대화를 봤는지 알 수 없고 막지도 못한다.
- GPT가 요청과 달리 대화창에 요약이나 정답을 쓸 수 있다. 파일을 만들 수 없는 대화에서는 코드 블록 한 개로 받아 통째로 복사해야 하므로 답이 보일 수 있다.
- 그래서 Study Lab은 정답 열람 이력을 세 가지로만 기록한다: `unknown`(기본), `self_reported`(사용자가 봤다고 표시), `viewed_in_app`(Study Lab 안에서 서버 전용 값을 펼침). "보지 않았음"은 기록하지 않는다.
- 답을 봤다면 가져오기 화면의 `정답을 봤음` 표시를 켠다. 이 시나리오의 시도에는 `정답 열람 이력 있음`이 붙는다(독립 해결률 처리 [미정]).
- 이 절차는 사용자가 직접 파일을 옮기는 수동 절차다. 자동 업로드·자동 전송은 가정하지 않는다.

## 2. 표준 출제 요청문 `SL-PROMPT-AUTHOR` v1

```text
[Study Lab 표준 출제 · SL-PROMPT-AUTHOR v1]
DevOps/SRE 장애 대응 연습 문제 1개를 만들어 줘.

출력 규칙
- 대화창에는 "파일을 만들었습니다"와 파일 이름 외에 아무 내용도 쓰지 마. 증상·원인·명령·힌트를 대화에 쓰지 마.
- 파일을 만들 수 있으면 <시나리오ID>.scenario.json 파일 1개로 줘. 파일을 만들 수 없으면 설명 없이 ```json 코드 블록 1개만 줘.
- 엄격한 JSON(주석·후행 쉼표 금지, UTF-8).

형식: schema_version "scenario-package/0.1"
- scenario: id(형식 AAA-00, 내가 정하지 않았으면 EX-로 시작), title, summary, tags(영문 소문자), concepts(평가 개념 3~6개), difficulty(쉬움/보통/어려움), estimated_minutes(25), locale "ko-KR". title과 summary에 원인을 쓰지 마.
- provenance: source_kind "external_gpt", generation { tool "외부 GPT", model 네 모델 이름, prompt_ref "SL-PROMPT-AUTHOR", prompt_version 1 }.
- public.incident: started_at, symptoms(관측 가능한 증상만), alerts, impact. public.first_question(정답을 암시하지 않는 질문 1개).
- private: root_cause, states { initial, list }, observations[{id,state,command,output}], recovery_rules[{id,from[],command,to,safety "safe|unsafe",output,note}], verification { state, observation_ids[], expect }, hints { H1 방향, H2 관측 대상, H3 명령, H4 설명 }, rubric { 개념마다 L0, L1, L2 문장 }.

품질 규칙
1. 한 상태에서 쓴 관측 명령은 모든 상태에서 출력이 있어야 한다. 같은 상태·같은 명령 출력은 하나뿐이다.
2. 증상에 쓴 지표(예: p95)는 복구 뒤 상태의 관측으로도 다시 볼 수 있어야 하고 verification.observation_ids에 넣는다.
3. 그럴듯한 오답 가설 1개를 버릴 수 있는 반증 관측을 하나 이상 넣는다.
4. safe 복구로 시작 상태에서 검증 상태에 갈 수 있고, 위험하지만 그럴듯한 unsafe 복구를 하나 넣는다.
5. rubric은 concepts의 모든 개념에 L0, L1, L2를 빠짐없이 쓴다. L1은 "힌트를 받은 뒤 수행", L2는 "힌트 없이 설명·예측"이 드러나게 쓴다.
6. 명령은 가상 CLI 문자열일 뿐 실행되지 않는다. 실제 회사·도메인·IP·계정·키를 쓰지 마. 도메인은 *.example만.
7. 출력에 HTML·링크·스크립트를 넣지 마.

주제 조건: (원하면 여기에 주제나 피할 주제를 적는다)
```

## 3. 오류 수정 요청문 `SL-PROMPT-FIX` v1

```text
[Study Lab 오류 수정 · SL-PROMPT-FIX v1]
첨부한 두 파일을 써 줘: (1) 원래 시나리오 패키지 JSON, (2) Study Lab 가져오기 오류 보고서 JSON(import-report/0.1).

할 일
- 보고서의 missing 경로와 severity가 error·warning인 issues를 모두 고친 전체 패키지 파일을 다시 만들어 줘.
- scenario.id는 그대로 두고 scenario.base_version에 보고서의 package.version_assigned 값을 넣어.
- 보고서에 없는 부분은 고치지 마. 고칠 수 없는 항목이 있으면 그 경로만 파일 이름 뒤 한 줄로 알려 줘.
- 출력 규칙과 품질 규칙은 SL-PROMPT-AUTHOR v1과 같다. 대화창에 원인·명령·힌트·루브릭 내용을 쓰지 마.
- provenance.generation.prompt_ref는 "SL-PROMPT-FIX", prompt_version은 1.
```

## 4. 후속 출제 요청문 `SL-PROMPT-NEXT` v1

```text
[Study Lab 후속 출제 · SL-PROMPT-NEXT v1]
첨부한 학습 결과 요약(learning-summary/0.1)을 보고 다음 연습 문제를 만들어 줘.

할 일
- request.kind가 "variant"면 request.parent 시나리오의 변형을 만든다: 다른 원인·다른 증상 조합으로 target_concepts를 다시 연습하게 하고, avoid_same_root_cause가 true면 원인을 같게 하지 마. provenance.parent에 request.parent를 넣어.
- request.kind가 "new"면 past_topics와 겹치지 않는 주제로 target_concepts를 연습하게 한다.
- weak_concepts의 개념은 scenario.concepts에 반드시 넣는다.
- provenance.request_ref에 summary_id를 넣고, prompt_ref "SL-PROMPT-NEXT", prompt_version 1.
- 개수는 request.count. 시나리오마다 파일 1개.
- 출력 규칙과 품질 규칙은 SL-PROMPT-AUTHOR v1과 같다. 대화창에 원인·명령·힌트·루브릭 내용을 쓰지 마.
- 요약에 없는 개인 정보나 과거 답변을 추측해 넣지 마.
```

## 5. 학습 결과를 GPT에 넘기는 절차

1. Study Lab `학습 결과 내보내기`에서 기간과 요청 종류(`new`/`variant`)를 고른다.
2. 미리보기에서 포함 항목을 확인한다. 정답·서버 전용 규칙·개인 식별 정보는 처음부터 없다. 답변 원문·명령 원문·메모도 기본 제외다.
3. 사용자가 확인을 누른 뒤 파일을 내려받는다. Study Lab은 이 파일을 어디에도 보내지 않는다.
4. 사용자가 GPT 대화에 `SL-PROMPT-NEXT`와 함께 직접 첨부한다.
5. 돌아온 패키지는 1절 절차로 가져온다. 변형은 부모 시도 완료 후 최소 간격이 지나야 추천된다(간격 [미정]).
