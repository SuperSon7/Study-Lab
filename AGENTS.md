# Study Lab

## Project
Study Lab은 GPT 문제를 수동으로 가져와 서술형 또는 가상 터미널로 푸는 로컬 Node.js 앱이다.
기획, 디자인, 개발 팀을 Orca로 운영한다. 루트의 agent-kit.yaml이 설정 원본이며
orca.yaml은 새 작업 공간에서 .agent-kit/scripts/worktree-setup.mjs를 실행한다.

## Commands
저장소 루트에서 Node.js로 실행한다. 현재 설치할 의존성과 복사할 .env 파일이 없다.

- 작업 공간 초기화 확인 — `node .agent-kit/scripts/worktree-setup.mjs`
- 설정 변경 후 동기화 — `node "$env:USERPROFILE\wkspaces\agent-kit\bin\agent-kit.mjs" sync .`
- 키트 점검 — `node "$env:USERPROFILE\wkspaces\agent-kit\bin\agent-kit.mjs" doctor .`
- 다른 컴퓨터에서는 위 두 명령의 CLI 경로를 해당 컴퓨터의 agent-kit 경로로 바꾼다.
- 앱 실행 — `node lab/server.mjs` 후 http://127.0.0.1:8787/ 접속. Windows에서는 `Study Lab.cmd`로도 실행할 수 있다.
- 앱 검증 — `node --test lab/test.mjs` 및 `node --check lab/app.js`. 별도 빌드와 린트는 없다.
- 문제와 기록은 사용자 홈의 `.study-lab/library.json`에 평문으로 저장한다. 실제 비밀 값은 입력하지 않는다.

## Boundaries
- 기본 브랜치는 master다. 변경은 별도 브랜치에서 진행하고 PR로 검토한다.
- .agent-kit/과 아래 관리 블록은 sync가 생성한다. 프로젝트 설정은 agent-kit.yaml에서 수정한다.
- 인증 상태, 로컬 캡처 및 사용량 기록은 커밋하지 않는다.

## Design
디자인 팀은 화면 스펙을 작성하고 PC·모바일 시안을 제작해 비교한다.
정적 시안은 `docs/design/drafts/index.html`을 브라우저에서 바로 열어 비교한다.
갤러리 첫 화면을 캡처하려면 저장소 루트에서 다음 명령으로 시안 폴더만 제공한다.

```sh
python -m http.server 8765 --bind 127.0.0.1 --directory docs/design/drafts
```

다른 터미널에서 `node .agent-kit/scripts/capture.mjs --only gallery`를 실행한다.
캡처 대상은 정적 갤러리이며 PC·모바일 시안은 갤러리의 뷰포트 버튼으로 전환한다.

<!-- agent-kit:begin v0.1.1 — 이 블록은 agent-kit sync가 관리한다. 직접 고치지 말고 프로젝트 규칙은 블록 밖에 쓴다. -->
## Agent team (agent-kit)

켜진 팀: planning, design, dev · 오케스트레이터: orca · 기본 모드: delivery
팀 정의 `.agent-kit/teams/`, 역할 배치 `.agent-kit/config/agents.yaml`, 모델 등급 `.agent-kit/config/models.yaml`,
상태·라벨 `.agent-kit/core/STATE.md`, 안전 `.agent-kit/core/SAFETY.md`, 인계 `.agent-kit/core/HANDOFF.md`.
이 블록과 블록 밖 프로젝트 규칙이 충돌하면 블록 밖 규칙을 따른다.

디자인 작업은 .agent-kit/teams/design/TEAM.md와 .agent-kit/skills/ 아래 design-spec, ui-draft, design-review의 SKILL.md를 우선한다.
실제 화면 근거 → 적용 → 동일 상태 캡처로 독립 검수한다. 시각 품질과 기능을 분리하고 최종 시각 승인은 사람이 한다.
### 일의 단위
1. 일은 GitHub Issue 단위로 한다. Issue 하나 = 브랜치 하나 = 작업 공간 하나 = PR 하나.
2. 수용 기준이 없는 Issue는 구현하지 않는다. `needs-spec` 라벨을 요청하고 멈춘다.
3. PR은 작게 유지한다(생성 파일 제외 400줄 안팎). 넘으면 Issue를 쪼개자고 제안한다.
4. 동작 수정과 구조 정리를 한 PR에 섞지 않는다.

### 협업
5. 다른 에이전트와는 Issue·PR 코멘트와 파일로만 소통한다. 대화 기록에 의존하지 않는다.
6. 구현한 회사와 다른 회사의 모델이 리뷰한다. 어쩔 수 없이 같은 회사가 리뷰하면 PR에 `same-vendor-review`라고 적는다.
7. 단계를 끝내거나 멈출 때는 `.agent-kit/core/HANDOFF.md` 형식의 인계 노트를 남긴다.

### 품질
8. 프로젝트 `AGENTS.md`의 `## Commands`에 있는 검증 명령을 통과시킨다. 실패를 테스트 수정으로 덮지 않는다. 검증을 못 돌렸으면 그 사실과 이유를 적는다.
9. 기존 코드의 패턴을 먼저 따른다. 새 의존성, 새 프레임워크, 구조 변경은 사람 승인 사항이다(`.agent-kit/core/SAFETY.md`).
10. 실제로 실행하지 않은 결과·수치를 쓰지 않는다.

### 경계
11. 머지하지 않는다. main(기본 브랜치)에 직접 push하지 않는다. 자기 PR을 승인하지 않는다.
12. `.agent-kit/core/SAFETY.md`의 "사람 승인" 항목에 걸리면 `needs-human` 라벨과 이유를 남기고 멈춘다.

## Review guidelines
- P0: 데이터 손실, 보안(인증 우회, 인젝션, 비밀 노출), 크래시.
- P1: 수용 기준 미충족, 회귀, 에러·경계값 누락, 테스트 없는 동작 변경, 테스트를 약하게 고침, 디자인 토큰 미사용, 범위 밖 변경 혼입.
- 이번 변경이 만든, 코드로 입증 가능한 결함만 지적한다. 스타일·취향은 지적하지 않는다.
<!-- agent-kit:end -->
