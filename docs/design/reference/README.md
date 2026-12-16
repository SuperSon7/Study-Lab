# 시안 R · DevOps Gym (가칭) 6화면 프로토타입

승인된 시안 R 작업 공간(`5a465b2`, [DESIGN.md f4145d2](https://github.com/SuperSon7/Study-Lab/blob/f4145d2f55c09f3b64051b006b35d0ca9fd94cc3/DESIGN.md) 기준)을 보존하고, 나머지 5개 화면(홈 · Lab 목록 · 평가 결과 · 복습 과제 · 시도 이력)을 같은 시각 기준과 문서의 색 토큰 안에서 연결한 단일 자립형 HTML 프로토타입이다. 모든 화면은 **가상 예시**이며, 작업 공간 외 5개 화면은 독립 검수와 사람 시각 승인을 기다리는 **[제안]**이다.

[단일 HTML 열기](index.html)에서 **Download raw file**로 저장한 뒤 브라우저로 연다. 같은 페이지에서 PC와 모바일 보기를 전환할 수 있다. 새로고침하면 입력이 초기화된다.

기본 캡처는 6화면 × 2종으로 12장이다. 작업 공간 보조 파일 8장 중 2장은 기존 링크 유지를 위해 같은 기본 화면을 다른 이름으로 제공한다.

## 6화면 바로 보기 (PC 1440 · 모바일 390)

| 화면 | 상태 | 모바일 390 PNG | PC 1440 PNG | 직접 진입 링크 |
|---|---|---|---|---|
| 1. 홈 (이어하기) | 제안 | [모바일 홈](shots/mobile-home.png) | [PC 홈](shots/pc-home.png) | `index.html?screen=home` |
| 2. Lab 목록 | 제안 | [모바일 Lab 목록](shots/mobile-labs.png) | [PC Lab 목록](shots/pc-labs.png) | `index.html?screen=labs` |
| 3. Lab 작업 공간 | 확정 R 보존 | [모바일 작업 공간](shots/mobile-workspace.png) · [360px](shots/mobile-360.png) | [PC 작업 공간](shots/pc-workspace.png) | `index.html?screen=workspace` |
| 4. 평가 결과 | 제안 | [모바일 평가 결과](shots/mobile-eval.png) | [PC 평가 결과](shots/pc-eval.png) | `index.html?screen=eval` |
| 5. 복습 과제 | 제안 | [모바일 복습 과제](shots/mobile-review.png) | [PC 복습 과제](shots/pc-review.png) | `index.html?screen=review` |
| 6. 시도 이력 | 제안 | [모바일 시도 이력](shots/mobile-history.png) | [PC 시도 이력](shots/pc-history.png) | `index.html?screen=history` |

작업 공간 상세 상태: [장애 상세](shots/mobile-390-incident.png) · [제출 전 관측 원본](shots/mobile-390-sheet.png) · [제출 후 모바일](shots/mobile-390-submitted.png) · [제출 후 용량 비교](shots/mobile-390-comparison.png) · [제출 후 PC](shots/pc-1440-submitted.png)

## 모바일 6화면 미리보기 (390 × 844)

휴대폰 GitHub 화면에서도 6개 화면의 위계와 흐름을 바로 확인할 수 있도록 모바일 캡처를 상단에 배치했다. 각 이미지를 누르면 원본 해상도로 열린다.

### 1. 홈 — 재진입 블록과 이어하기

![모바일 홈: EX-01 시도 2 단계, 미답 질문, 가설, 마지막 관측과 이어하기 버튼](shots/mobile-home.png)

### 2. Lab 목록 — 상태 필터와 행별 단일 주 행동

![모바일 Lab 목록: 전체·진행 중·복습 대기·미평가·평가됨·신규 필터와 상태별 주 행동](shots/mobile-labs.png)

### 3. Lab 작업 공간 — 확정 R 보존 (PC→모바일 재개)

![모바일 작업 공간: 미답 질문, PC 가설·예상, 마지막 관측과 반증 입력](shots/mobile-workspace.png)

### 4. 평가 결과 — 개념별 근거 문장과 복습 이동

![모바일 평가 결과: 개념별 레벨, L0와 미평가 구분, 근거 보기와 복습 과제 열기](shots/mobile-eval.png)

### 5. 복습 과제 — 약점 근거 기반 연습과 재도전

![모바일 복습 과제: 대기·진행 중·완료 필터와 원본 근거·재도전 연결](shots/mobile-review.png)

### 6. 시도 이력 — 시도별 격리와 읽기 전용 기록

![모바일 시도 이력: 시나리오 필터와 시도별 상태·기록 보기](shots/mobile-history.png)

## PC 1440 × 900 미리보기

- [PC 홈](shots/pc-home.png) · [PC Lab 목록](shots/pc-labs.png) · [PC 작업 공간 (반증 전)](shots/pc-workspace.png) · [PC 작업 공간 (반증 후)](shots/pc-1440-submitted.png) · [PC 평가 결과](shots/pc-eval.png) · [PC 복습 과제](shots/pc-review.png) · [PC 시도 이력](shots/pc-history.png)

![PC 1440 작업 공간: 반증 기록 전 멘토 질문, 가설·예상·반증 줄, 경보 차트와 가상 터미널](shots/pc-workspace.png)

![PC 1440 평가 결과: 개념별 근거 문장, L0 대 미평가 구분, L3·L4 잠김 사유](shots/pc-eval.png)

## 여는 방법과 직접 진입 링크

`docs/design/reference/index.html`은 외부 글꼴·스크립트·이미지·네트워크 요청이 없는 **단일 자립형 HTML**이다. 브라우저에서 바로 열거나 로컬 정적 서버로 연다.

- **모바일 진입**: 뷰포트 폭 760px 이하에서는 상단 시안 제어판을 자동으로 숨겨 불필요한 제어판 없이 앱 화면이 즉시 전체 높이(`100dvh`)로 열린다. 모바일 상단 오른쪽 점검 버튼으로 빈 상태·로딩·오류·복원 불가·오프라인 상태를 확인할 수 있다. 제어판을 강제로 보려면 `?controls=1`을 붙인다.
- **데스크톱 진입**: 상단 제어 바에서 6화면 직접 이동, `PC + 모바일 / PC 1440 / 모바일 390 / 모바일 360` 보기 전환, 화면 상태(`기본 / 빈 상태 / 로딩 / 오류 / 복원 불가 / 25분 경과`), 저장 상태(`저장됨 / 오프라인 / 저장 실패`)를 전환한다.
- **단독 캡처용 URL**: `?solo=1&view=pc&screen=<id>`, `?solo=1&view=m390&screen=<id>`, `?solo=1&view=m360&screen=<id>` (`id`: `home`, `labs`, `workspace`, `eval`, `review`, `history`).
- **상태·흐름 직접 진입**: `?screen=home&from=notif`(추천 알림 진입), `?screen=labs&filter=review`, `?screen=eval&state=empty`, `?screen=workspace&save=failed`, `?screen=home&state=unrestorable`, `?screen=workspace&state=overtime`.

## 연결된 핵심 사용자 흐름 (#5 스펙 1절)

1. **흐름 (a) 홈 → 이어하기 → 작업 공간 → 중간 평가 → 복귀**: 홈 재진입 블록의 `EX-01 이어하기`로 `EX-01 · 시도 2`에 진입하고, 초안을 작성한 뒤 `중간 평가`로 이동했다가 `작업 공간으로 돌아가기`를 누르면 초안·단계·질문이 그대로 유지된다.
2. **흐름 (b) Lab 목록 → 필터·상태 → 시작/재도전**: 상태 칩(`전체 · 진행 중 · 복습 대기 · 미평가 · 평가됨 · 신규`, URL 반영)과 빈 필터 결과 `필터 해제`를 제공한다. `시작`·`재도전`은 확인 대화상자를 거쳐야 새 시도가 생긴다.
3. **흐름 (c) 추천 알림 → 시작 확인 → 완료 → 최종 평가**: 홈의 `추천 알림 진입`(`?from=notif`)에서 추천 행이 강조되며, `EX-04 시작` 확인 전에는 시도가 생성되지 않는다. 6단계를 기록하고 `완료·최종 평가`를 실행하면 `H0` 독립 해결 평가 결과와 홈 지표가 갱신된다.
4. **흐름 (d) 평가 근거 → 읽기 전용 원본 → 복습 과제 → 재도전 격리**: `EX-01 · 시도 1` 평가 결과에서 근거 링크를 누르면 입력란 없는 읽기 전용 기록의 해당 항목으로 이동·강조되고, 복귀 시 원래 근거 버튼으로 포커스가 돌아간다. 약점 개념(`반증 관측 설계 · L0`)의 `복습 과제 열기`는 1번 조작으로 이동하며, 복습 후 `원본 Lab 재도전`은 이전 시도(`시도 1`, `시도 2`)를 건드리지 않고 격리된 `시도 3(H0)`을 만든다.

## 비교 근거와 적용 (DESIGN.md f4145d2 기준)

원본 캡처·로고·문구는 저장소에 싣지 않고 출처와 관찰 근거만 남긴다.

| 근거 | 출처 | 우리 6화면에 적용한 것 | 가져오지 않은 것과 이유 |
|---|---|---|---|
| 주 레퍼런스: Linear UI 리디자인 After | <https://linear.app/now/how-we-redesigned-the-linear-ui> | 바깥 면(`#F2F2F4`) 위 8px 안쪽 작업 면(`#FCFCFD`), 1px 선, 그림자 없는 평면, `이름 → 값` 속성 줄, 2줄 Inbox 행(Lab 목록), 목록+상세 분할(복습·이력), 이슈 상세+오른쪽 속성 열(평가 결과), 중립 팔레트 + 단일 인디고(`#4E56C8`) | 아바타, 이모지, 어두운 테마, 협업 메타, Inter 웹 글꼴(새 의존성이라 미도입) |
| 보조 1: Vercel 런타임 로그 | <https://vercel.com/docs/logs/runtime> | 청회색 터미널 면(`#E1E6EF`) + 상단 2px 경계(`#53617A`), `시:분` 강조, 굵은 명령과 정렬된 고정폭 출력(작업 공간·홈 마지막 관측) | 대량 필터, 히스토그램(시간축 요약은 경보 차트가 담당) |
| 보조 2: USWDS Step Indicator | <https://designsystem.digital.gov/components/step-indicator/> | 6구간 막대 + `3/6 예상·반증 관측` 분모 순번(PC는 6단계 이름 포함, 모바일과 홈 재진입 블록은 현재 순번·제목만) | 원형 숫자 배지 |
| 보조 3: GOV.UK File Upload Error | <https://design-system.service.gov.uk/components/file-upload/> | 실패 영역 왼쪽 3px 적색 세로선 + 원인 문장 + 제자리 `다시 시도`(6화면 오류·복원 불가 상태) | 파일 업로드 컨트롤, CSV·2MB 조건, GOV.UK 서체 |

## 제작자 점검 기록 · 작업 공간 P1 수정 (`5a465b2`)과 추가 정리

- **시간축·임계치**: 경보 차트 분 단위 선형 X축(`07:40` x=236.53, `07:41` 경보선·강조선 시작 x=247.1 일치)과 `수치 표` 12행 대화상자 보존.
- **반증 전후 비교**: 기본 상태에서 용량 비교 막대 0건, 반증 관측 제출 후에만 PC 터미널과 모바일 시트에 `반증 기록 후 비교 · 공통 축 0~40G`와 `4/6 원인` 단계 활성화.
- **모바일 진입·초안 보존**: 쿼리 없는 모바일 기본 진입에서 제어판 0px, 가로 넘침 0(390/360/360×640). `장애 상세` → `수치 표` → `관측 원본` 시트 왕복 후 초안·초점 유지.
- **상태·키보드·저장 일관성**: 미지원 명령 중립 `미지원` 배지 + 인라인 `지원 명령 보기`, 터미널 `Esc` → 근거 기록 탈출, `F6`/`Shift+F6` 양방향 순환, 승인된 R 저장 상태 문구(`저장됨 08:04` / `저장 중…` / `오프라인 · 기기 보관` / `저장 실패` + 별도 `다시 시도`)를 6화면 모두 일관 적용.
- **색·타이포 규칙**: `DESIGN.md` `f4145d2`에 정의된 색 토큰 24개(고유 값 23개)를 기준으로 함(인디고는 주 행동·현재 단계·포커스·반증 관측에만, 적색은 경보·오프라인·저장 실패·제자리 오류에만). 6화면 PC 실측 한글 고정폭 0건.

## 통합 확인과 남은 검수

Edge에서 오프라인 파일로 6화면을 각각 1440×900, 390×844, 360×800으로 열었다. 18개 조합에서 페이지 가로 넘침, 외부 요청, 실행 오류가 없었다. PC에서 입력한 시도 2 초안은 모바일 보기 전환과 중간 평가 복귀 후에도 유지됐다. 시도 1·2의 읽기 전용 기록과 시도 3 초안은 분리됐다.

저장 시각은 시도별로 유지된다. 시도 2를 08:05에 제출한 뒤 시도 1 평가에서 재도전하면 시도 3의 시작과 저장은 모두 08:06이고, 시도 2의 기록에는 08:05가 남는다. Edge에서 저장 중 시도 전환, 오프라인 기록 후 재시도, 제출 직후 중간·최종 평가 시각을 확인했다. 기존 완료 예시는 종료 시각을 마지막 저장 시각으로 표시한다. 독립 검수와 새 5화면의 사용자 승인은 아직 끝나지 않았다.

## [제작자 자체 검증](https://github.com/SuperSon7/Study-Lab/issues/5#issuecomment-7763933809) 결과와 한계

- **브라우저 검증 (Microsoft Edge headless + Playwright, 로컬 `127.0.0.1` 정적 서버)**:
  - 36/36 항목 통과: 모바일 390×844·360×800·360×640 기본 진입(제어판 숨김·넘침 0), 6화면 PC 1440·모바일 390·360 가로 넘침 0 및 콘솔/페이지 오류 0, 6화면 PC 한글 고정폭 0건, 6화면 모바일 390 터치 영역 44×44px 미만 0건, 작업 공간 P1 5건 전부 회귀 없음, 4개 핵심 사용자 흐름(이어하기→중간평가→복귀, Lab 필터·빈필터, 추천 알림 시작 확인→완료·최종평가, 평가 근거 읽기 전용→복습→재도전 격리) 및 6화면×5상태(`empty`/`loading`/`error`/`unrestorable`/`overtime`) 무오류 확인.
- **Impeccable 적용 기록**:
  - `context` 로드(PRODUCT.md, DESIGN.md) → `operate`·`craft-floor` 기준 적용 → 시각 점검(`critique`·`audit`·`polish` 자체 점검: 모바일 필터 칩 축소 잘림 수정, 홈 지표 분모 11→10 교정, 한글 고정폭 잔여 2건 제거, 모바일 복습 주 버튼 단일화, 제출 후 스크롤 상단 복귀, 시트 전환 대기 후 재캡처).
  - `impeccable detect --json docs/design/reference/index.html`: **warning 0건**(`skipped-heading` 해소), advisory 1건(`repeating-stripes-gradient`: `DESIGN.md` 제안 L3·L4 잠금 칸 빗금 표현으로 의도적 유지).
- **명시적 한계 (결함과 구분)**:
  - **가상 데이터·단일 페이지 메모리**: 모든 시나리오·시도·평가는 가상 데이터이며, PC↔모바일 상태 공유는 한 페이지 안의 메모리에서만 동작한다. 새로고침하면 초기화되며 실제 계정, 서버 저장, 기기 간 실시간 동기화, 운영 배포는 구현하지 않았다.
  - **미검증 환경**: 실제 물리 휴대폰, 가상 키보드 팝업 시 `interactive-widget=resizes-content` 동작, iOS Safari, 스크린 리더 낭독, Pretendard 글꼴 설치 환경은 확인하지 못했다(Windows 캡처는 맑은 고딕으로 렌더링됨).
  - **독립 검수 및 시각 승인 대기**: 위 점검은 구현자(ui-drafter) 자체 확인이며, 별도 독립 검수자(design-reviewer) 판정과 사람의 최종 시각 승인이 필요하다.
