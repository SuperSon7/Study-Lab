# 외부 GPT 요청문과 파일 전달 절차

정기 ChatGPT 훈련에서 그대로 복사해 쓰는 한국어 요청문이다. 상태: **[제안]**(Issue [#7](https://github.com/SuperSon7/Study-Lab/issues/7)). 문제를 만들고 고치고 변형하는 일은 외부 GPT가 하고, Study Lab은 받은 파일을 검증·관리하고 연습·평가·복습을 맡는다.

## 0. 공통 참조자료와 입력 목록

모든 요청은 **새 대화에서도** 아래 첨부만으로 끝나야 한다. 이전 대화의 기억에 기대지 않는다.

| ID | 용도 | 첨부 1 (공통 참조자료, 항상) | 첨부 2 | 첨부 3 |
|---|---|---|---|---|
| `SL-PROMPT-AUTHOR` v1 | 새 문제 출제 | [`package-spec.md`](package-spec.md) | 없음 | 없음 |
| `SL-PROMPT-FIX` v1 | 가져오기 오류 수정 | [`package-spec.md`](package-spec.md) | 패키지: 보고서 `external_share.original_package`가 `allowed`면 원본, `blocked`면 **전달용 사본**(5절 관문 통과본) | 가져오기 오류 보고서 |
| `SL-PROMPT-NEXT` v1 | 학습 결과 기반 후속 출제·변형 | [`package-spec.md`](package-spec.md) | 학습 결과 요약(관문 통과, 사용자 확인 완료) | 없음 |

- 공통 참조자료 `package-spec.md` 하나에 필드 구조(하위 필드 포함), 출력 규칙(1.2), 품질 규칙 10개(1.3), 보고서·요약 읽는 법, `"[REMOVED]"` 처리 규칙이 모두 있다.
- 요청문 문구는 그 규칙을 다시 적지 않고 "첨부 1의 몇 절"로 가리킨다. 규칙을 고칠 때는 `package-spec.md` 한 곳만 고친다.
- 패키지의 `provenance.generation.prompt_ref`·`prompt_version`에 요청문 ID와 버전을 적게 한다.

## 1. 답을 보지 않는 파일 전달 절차

1. 요청문을 붙여 넣고 0절 표의 파일을 첨부한다.
2. GPT가 파일을 만들 수 있는 대화라면 결과 파일을 **열지 않고** 내려받는다(`<시나리오ID>.scenario.json`).
3. Study Lab 가져오기 화면에 올린다. 화면은 공개 필드와 검증 결과(단계별 통과, 오류 경로, 빠진 항목 경로)만 보여 준다.
4. 결과가 `초안`이거나 경고가 있으면 오류 보고서를 내려받는다. 보고서는 어떤 필드 값도 인용하지 않는다.
5. 보고서의 `external_share.original_package`를 본다.
   - `allowed` → 원본 파일을 열지 않고 `SL-PROMPT-FIX`에 첨부한다.
   - `blocked`(민감정보·정답 누출 경고) → **원본을 첨부하지 않는다.** Study Lab `전달용 사본 만들기`로 경고 경로 값을 `"[REMOVED]"`로 지우고 재검사한 뒤, 지운 경로 목록을 확인하고 직접 내려받아 그 사본을 첨부한다. 정답을 열어 볼 필요가 없다.
   - 중단 조건([규격](package-spec.md) 5절)에 걸리면 FIX를 쓰지 않고 `SL-PROMPT-AUTHOR`로 새 문제를 받는다.
6. 결과가 `검수 대기`이고 경고가 0이면 검수 화면에서 서버 전용 값을 펼치지 않고 승인할 수 있다 [제안].

### 한계 (숨기지 않는다)

- 내려받은 JSON 파일은 사용자가 언제든 열 수 있다. Study Lab은 서비스 밖에서 파일이나 대화를 봤는지 알 수 없고 막지도 못한다.
- GPT가 요청과 달리 대화창에 요약이나 정답을 쓸 수 있다. 파일을 만들 수 없는 대화에서는 코드 블록을 통째로 복사해야 하므로 답이 보일 수 있다.
- 정답 열람 이력은 세 가지로만 기록한다: `unknown`(기본), `self_reported`(사용자가 봤다고 표시), `viewed_in_app`(Study Lab 안에서 서버 전용 값을 펼침). "보지 않았음"은 기록하지 않는다.
- 답을 봤다면 가져오기 화면의 `정답을 봤음`을 켠다(독립 해결률 처리 [미정]).
- 학습 결과 요약에는 부모 문제의 정답 원인이 없다. 그래서 GPT도 같은 원인을 피했는지 확인할 수 없고, 같은 원인 회피는 보장되지 않는다. Study Lab이 가져올 때 서버 안에서 부모 원인과 비교해 검수 경고로 알린다(로컬 검수, 값은 보여 주지 않음).
- 모든 전달은 사용자가 직접 한다. 자동 업로드·자동 전송은 가정하지 않는다.

## 2. 표준 출제 요청문 `SL-PROMPT-AUTHOR` v1

```text
[Study Lab 표준 출제 · SL-PROMPT-AUTHOR v1]
첨부 1은 Study Lab 공통 참조자료(package-spec.md)다. 이 파일만 기준으로 삼아.

DevOps/SRE 장애 대응 연습 문제 1개를 scenario-package/0.1 형식으로 만들어 줘.
- 필드 구조: 첨부 1의 1.1 표. 표에 없는 필드는 넣지 마.
- 출력 규칙: 첨부 1의 1.2를 지켜. 대화창에는 파일 이름 외에 아무 내용도 쓰지 마.
- 품질 규칙: 첨부 1의 1.3의 10개를 모두 지켜. 특히 개념마다 L0·L1·L2 루브릭, 모든 상태에 같은 관측 명령, 복구 뒤 증상 지표 관측.
- provenance: source_kind "external_gpt", generation { tool "외부 GPT", model 네 모델 이름, prompt_ref "SL-PROMPT-AUTHOR", prompt_version 1 }.
- scenario.id를 내가 정하지 않았으면 EX-로 시작해. concepts는 3~6개, estimated_minutes 25.

주제 조건: (원하면 주제나 피할 주제를 적는다)
```

## 3. 오류 수정 요청문 `SL-PROMPT-FIX` v1

```text
[Study Lab 오류 수정 · SL-PROMPT-FIX v1]
첨부 1은 Study Lab 공통 참조자료(package-spec.md), 첨부 2는 시나리오 패키지(원본 또는 "[REMOVED]"가 들어간 전달용 사본), 첨부 3은 가져오기 오류 보고서(import-report/0.1)다. 이 세 파일만 기준으로 삼아.

할 일
- 첨부 1의 2절 "외부 GPT가 읽는 법"대로, 보고서 missing의 경로를 첨부 1의 1.1 구조(하위 필드 포함)로 채우고, severity가 error·warning인 issues를 첨부 1의 1.3 규칙대로 고친 전체 패키지 파일을 다시 만들어 줘.
- 값이 "[REMOVED]"인 자리는 같은 역할의 새 가상 값으로 채워. 실제 이메일·IP·키를 쓰지 말고, 공개 문장에는 원인을 쓰지 마.
- scenario.id는 그대로 두고 scenario.base_version에 보고서 package.version_assigned 값을 넣어.
- 보고서에 없는 부분은 고치지 마. 고칠 수 없는 항목이 있으면 그 경로만 파일 이름 뒤 한 줄로 알려 줘.
- 출력 규칙은 첨부 1의 1.2. 대화창에 원인·명령·힌트·루브릭 내용을 쓰지 마.
- provenance.generation.prompt_ref "SL-PROMPT-FIX", prompt_version 1.
```

## 4. 후속 출제 요청문 `SL-PROMPT-NEXT` v1

```text
[Study Lab 후속 출제 · SL-PROMPT-NEXT v1]
첨부 1은 Study Lab 공통 참조자료(package-spec.md), 첨부 2는 학습 결과 요약(learning-summary/0.1)이다. 이 두 파일만 기준으로 삼아.

할 일
- 첨부 1의 3절 "외부 GPT가 읽는 법"대로 다음 연습 문제를 request.count개 만들어 줘. 시나리오마다 파일 1개.
- weak_concepts의 개념은 모두 scenario.concepts에 넣어.
- request.kind가 "variant"면 request.parent_public과 다른 증상 조합으로 만들고, provenance.parent에 request.parent를 넣어. avoid_same_root_cause가 true면 parent_public 증상에서 짐작되는 원인과 다른 원인을 골라. 부모 정답 원인은 요약에 없으니 추측해서 적지 말고, 같은 원인 회피를 보장할 수 없다는 점은 Study Lab이 확인한다.
- request.kind가 "new"면 past_topics와 겹치지 않는 주제로 만들어.
- 필드 구조는 첨부 1의 1.1, 출력 규칙은 1.2, 품질 규칙은 1.3 10개 전부.
- provenance.request_ref에 summary_id, prompt_ref "SL-PROMPT-NEXT", prompt_version 1.
- 요약에 없는 개인 정보나 과거 답변을 추측해 넣지 마.
```

## 5. 학습 결과를 GPT에 넘기는 절차

1. Study Lab `학습 결과 내보내기`에서 기간과 요청 종류(`new`/`variant`)를 고른다.
2. Study Lab이 요약을 만들고 [규격](package-spec.md) 5절 검사를 한다. 경고가 있으면 해당 항목을 빼고 다시 검사한다. 남으면 내보내기를 중단한다.
3. 미리보기에서 포함 항목을 확인한다. 정답·서버 전용 규칙·개인 식별 정보는 처음부터 없다. 답변 원문·명령 원문·메모도 기본 제외다.
4. 사용자가 확인을 체크해야 파일이 만들어진다. Study Lab은 이 파일을 어디에도 보내지 않는다.
5. 사용자가 GPT 대화에 `SL-PROMPT-NEXT`와 함께 `package-spec.md`·요약을 직접 첨부한다.
6. 돌아온 패키지는 1절 절차로 가져온다. 변형은 부모 원인과의 로컬 비교 경고를 검수에서 확인하고, 부모 시도 완료 후 최소 간격이 지나야 추천된다(간격 [미정]).
