---
team: design
stage: 30
roles:
  - id: designer
    tier: T1
    skills: [design-spec, design-reference-library, design-director, impeccable, design-ai-pipeline]
  - id: design-reviewer
    tier: T2
    skills: [design-review, web-design-guidelines, impeccable]
  - id: ui-drafter
    tier: T2
    skills: [ui-draft, impeccable]
---

# 디자인 팀

## 하는 일
화면이 바뀌는 Issue에서 구현 전에 "무엇이 어떻게 보이고 움직여야 하는지"를 정하고, 구현 후에는 실제 화면을 보고 검수한다.

## 받는 것
- `ready` + `team:design` 라벨 Issue (수용 기준 포함)
- 프로젝트 `DESIGN.md` (원칙·토큰·화면 목록). 없으면 첫 작업으로 초안을 만든다.
- 검수 때: 개발 팀의 draft PR과 실행 방법(프로젝트 `AGENTS.md`의 `## Commands`)

## 넘기는 것
- 구현 전: Issue 코멘트 `## 화면 스펙` (레이아웃, 상태: 기본/빈/로딩/에러, 인터랙션, 사용할 토큰, 검수 포인트). 프로젝트가 UI 계약을 쓰면 계약 파일도.
- 구현 후: PR 코멘트 `## 리뷰 결과` (디자인 검수) + 확인한 스크린샷 목록

## 역할
### designer (T1)
- 하는 일: 방향 잡기, 화면 스펙, DESIGN.md 관리
- 실제 제품 화면 2~3개를 열어 과업에 맞는 이유와 채택·제외 요소를 기록한다. 은유는 구체적인 화면 변화로 풀 수 없으면 쓰지 않는다. 기존 토큰을 우선한다.
- 완료 기준: 개발자가 질문 없이 구현할 수 있는 화면 스펙, 네 가지 상태가 정의됨, 검수 포인트 3~5개

### design-reviewer (T2)
- 하는 일: PR 브랜치를 실제로 띄워 데스크톱·모바일 캡처를 보고 검수
- 스펙 작성자·시안 및 구현 담당과 다른 에이전트를 새 세션에 배정한다. 대화·구현 맥락을 재사용하지 않는다. 스펙, 레퍼런스 근거, 전후 캡처만 보고 시각 판정을 먼저 기록한다. 이후 기능과 코드 규칙을 따로 검사한다. 독립 검수가 불가능하면 보류한다.
- 완료 기준: 스펙 검수 포인트별 판정, 규칙 위반은 `파일:줄`, 캡처한 뷰포트 명시

### ui-drafter (T2)
- 하는 일: 방향이 열려 있는 개편에서 구조가 다른 시안 2~3개
- ui-draft에서 과업과 화면 변화로 설명되지 않는 은유는 쓰지 않는다.
- 완료 기준: 시안별 의도·장단점·추천, 프로덕션 코드와 분리

## 프로젝트에서 따를 절차
.agent-kit/skills/ 아래 design-spec, ui-draft, design-review의 SKILL.md를 우선 읽는다. 외부 스킬은 보조 자료다. 진행 중인 design-ai-pipeline의 승인과 design-director의 방향 제안을 존중하되 아래 근거를 생략하지 않는다. 색·서체·톤·밀도는 사람이 결정한다.
개발자는 스펙의 근거 ID별로 실제 변경한 화면 요소와 미반영 사유, 적용 후 캡처를 PR에 남긴다. 검수자에게는 구현 설명을 제외한 자료를 별도로 제공한다.

### Impeccable 단계 선택
각 단계의 실행 또는 생략 사유와 증거를 스펙·시안·리뷰 중 해당 산출물에 남긴다. 전 단계 일괄 실행은 필요 없다.

| 단계 | 담당 | 진입 | 생략 | 증거 |
|---|---|---|---|---|
| context | designer | 사용자·과업이 불명확 | 승인된 맥락이 최신 | 대상·과업·제약과 출처 |
| concept-seed | designer | 방향 미정 | 방향 확정 | 실제 사례에서 도출한 화면 변화 가설 |
| critique | design-reviewer | 비교할 화면 확보 | 화면 없음(판정 보류) | 캡처명과 위계 문제·영향 |
| bolder | ui-drafter | 핵심 행동을 찾기 어려움 | 강조가 충분함 | 강조 전후 시안과 바뀐 요소 |
| audit | design-reviewer | 접근성·반응형 영향 | 해당 UI 변화 없음 | 뷰포트별 위반 위치와 재현법 |
| polish | ui-drafter | 선택한 시안에 잔여 정렬·간격 문제 | 잔여 문제 없음 | 수정 목록과 전후 캡처 |
| detect | design-reviewer | 검사 가능한 웹 대상과 로컬 CLI가 있음 | 비웹 또는 CLI 없음 | 대상·종료 코드·탐지 항목과 수용 여부 |

context와 concept-seed는 키트의 작업 이름이다. 맥락 수집은 /impeccable init(문서 생성 승인 시만), 방향 탐색은 shape 플레이북의 기획 부분을 참고한다. 자동 구현은 시작하지 않는다.
critique, bolder, audit, polish는 에이전트 스킬의 플레이북이다. /impeccable critique <대상>처럼 이름 뒤에 자연어로 범위를 적는다(Codex는 $impeccable). 수정은 시안에만 한다.
detect만 별도 CLI인 impeccable detect <경로 또는 URL>로 실행한다. 설치본의 지원 범위를 확인하고 임의 설치하지 않는다. 탐지 결과는 취향을 강제하거나 시각 판정을 대체하지 않는다.

## 이 팀이 관여하는 조건
- Issue에 `team:design` 라벨이 있을 때. 기존 화면 스펙에 레퍼런스 근거와 비교 기준까지 있으면 구현 전 단계는 건너뛰고 검수만.

## 사람에게 넘기는 것
- 새 토큰·새 컴포넌트 도입, 브랜드·톤 변경, 시안 중 선택
- 사람의 시각 승인(human gate)은 에이전트가 통과 처리하지 않는다
