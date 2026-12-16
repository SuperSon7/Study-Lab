(function () {
  'use strict';

  /* ========================================================================
     1. Identical Mock Data (Issue #5 Section 8 — Virtual Example Only)
     ======================================================================== */
  var DATA = {
    user: '연습생',
    todayLabel: '수요일 08:05 (Asia/Seoul)',
    nextSchedule: '다음 추천 금 08:00 (Asia/Seoul)',
    metrics: {
      independent: 3,
      assessedTotal: 10,
      unassessedExcluded: 5
    },
    stages: ['증상', '가설', '예상·반증 관측', '원인', '안전한 복구', '검증'],
    stagesB: ['증상', '가설', '예상·반증', '원인', '복구', '검증', '평가', '복습'],
    currentStageIndex: 2, // 예상·반증 관측
    labs: [
      {
        id: 'EX-01',
        name: '디스크 사용률 경고',
        status: 'in-progress',
        statusLabel: '진행 중 · 12분',
        action: '이어하기',
        actionTarget: 'workspace',
        summary: '시도 2 · 단계 반증 관측 · 최고 힌트 H2',
        date: '오늘 08:04',
        grade: '진행 중',
        hint: 'H2',
        reachedStage: 2,
        scorePattern: ['solid', 'solid', 'hatch', 'dot']
      },
      {
        id: 'EX-02',
        name: '메모리 사용량 지속 증가',
        status: 'assessed',
        statusLabel: '평가됨 · L2',
        action: '재도전',
        actionTarget: 'impact-retry',
        summary: '시도 1 · 개념 최고 L2 · 최고 힌트 H0',
        date: '12/14',
        grade: 'L2',
        hint: 'H0',
        reachedStage: 6,
        scorePattern: ['solid', 'solid', 'solid', 'solid']
      },
      {
        id: 'EX-03',
        name: '인증서 만료 임박 경보',
        status: 'review',
        statusLabel: '복습 대기 · 2',
        action: '복습',
        actionTarget: 'review-preview',
        summary: '복습 과제 2건 · 반증 관측 설계 외 1',
        date: '12/12',
        grade: 'L1',
        hint: 'H2',
        reachedStage: 7,
        scorePattern: ['solid', 'hatch', 'double', 'double']
      },
      {
        id: 'EX-04',
        name: 'DNS 응답 지연',
        status: 'new',
        statusLabel: '신규',
        action: '시작',
        actionTarget: 'impact-start-new',
        summary: '시도 없음 · 권장 25분',
        date: '—',
        grade: '신규',
        hint: 'H0',
        reachedStage: 0,
        scorePattern: ['empty', 'empty', 'empty', 'empty']
      },
      {
        id: 'EX-05',
        name: '작업 큐 적체',
        status: 'unassessed',
        statusLabel: '미평가',
        action: '평가 받기',
        actionTarget: 'eval-unassessed',
        summary: '시도 1 완료 · 평가 전 (지표 분모 제외)',
        date: '12/15',
        grade: '미평가',
        hint: 'H0',
        reachedStage: 5,
        scorePattern: ['solid', 'solid', 'dot', 'dot']
      }
    ],
    incident: {
      labId: 'EX-01',
      attempt: 2,
      title: '[가상] ex01-web-1 디스크 사용률 92% 경보',
      severity: '경고 (Warning)',
      alert: '/var 파티션 사용률 90% 임계치 초과 (현재 92%)',
      symptom: '웹 응답 지연 보고 및 쓰기 오류 간헐 발생',
      impact: '가상 웹 프런트엔드 요청 처리 지연',
      startedAt: '07:51 (Asia/Seoul)',
      host: 'ex01-web-1 (가상 호스트)'
    },
    supportedCommands: ['df', 'du', 'ls', 'cat', 'tail', 'ps', 'free', 'ss', 'systemctl'],
    hintLevels: [
      {
        level: 'H1',
        name: '방향',
        canGet: '지금 단계에서 점검할 관점 1줄',
        cannotGet: '구체적인 명령, 파일 경로, 정답 원인 없음'
      },
      {
        level: 'H2',
        name: '관측 대상',
        canGet: '가설을 반증하기 위해 살펴볼 대상 1개',
        cannotGet: '실행할 명령문, 복구 순서, 정답 원인 없음'
      },
      {
        level: 'H3',
        name: '명령',
        canGet: '확인에 쓸 수 있는 가상 터미널 명령 1개',
        cannotGet: '명령 순서 전체, 복구 절차, 정답 원인 없음'
      },
      {
        level: 'H4',
        name: '설명',
        canGet: '관측 결과 해석의 핵심 개념 설명',
        cannotGet: '정답 원인과 복구 순서 전체를 먼저 주지 않음'
      }
    ],
    evaluation: {
      labId: 'EX-01',
      labName: '디스크 사용률 경고',
      attempt: 1,
      kind: '최종 평가',
      evaluatedAt: '12/15 08:28',
      highestHint: 'H3',
      independentOutcome: '독립 해결 아님 · 최고 힌트 H3',
      concepts: [
        {
          id: 'c1',
          name: '증상 파악',
          level: 'L2',
          evidenceType: '독립 수행',
          hint: 'H0',
          evidenceLabel: '07:53 경보·증상 요약 답변',
          attemptId: 'EX-01-att-1',
          eventId: 'a1-e1',
          weak: false
        },
        {
          id: 'c2',
          name: '가설 수립',
          level: 'L2',
          evidenceType: '독립 수행',
          hint: 'H0',
          evidenceLabel: '07:53 가설 "로그 파일이 디스크를 채우고 있다"',
          attemptId: 'EX-01-att-1',
          eventId: 'a1-e1',
          weak: false
        },
        {
          id: 'c3',
          name: '관측 대상 선택',
          level: 'L1',
          evidenceType: '도움 받음 · H2',
          hint: 'H2',
          evidenceLabel: '08:01 힌트 H2 카드 · du -sh /var/log/*',
          attemptId: 'EX-01-att-1',
          eventId: 'a1-e5',
          weak: false
        },
        {
          id: 'c4',
          name: '반증 관측 설계',
          level: 'L0',
          evidenceType: '독립 시도 · 재구성 못 함',
          hint: 'H0',
          evidenceLabel: '07:56 예상 관측 답변 (반증 조건 누락)',
          attemptId: 'EX-01-att-1',
          eventId: 'a1-e2',
          weak: true,
          reviewTask: '반증 관측 설계: 가설이 틀렸을 때 보일 관측 2가지 쓰기'
        },
        {
          id: 'c5',
          name: '안전한 복구',
          level: 'L1',
          evidenceType: '도움 받음 · H3',
          hint: 'H3',
          evidenceLabel: '08:00 명령 기록 · H3 힌트 근거',
          attemptId: 'EX-01-att-1',
          eventId: 'a1-e4',
          weak: false
        },
        {
          id: 'c6',
          name: '검증',
          level: '미평가',
          evidenceType: '근거 없음',
          hint: null,
          evidenceLabel: '이 개념의 근거가 기록되지 않았습니다',
          attemptId: 'EX-01-att-1',
          eventId: null,
          weak: false
        }
      ],
      ladder: [
        { level: 'L4', label: '변형·지연 전이', desc: '다른 조건·지연 재확인에서도 독립 수행', locked: true, reason: 'L4 잠김 · 지연 변형 확인 전' },
        { level: 'L3', label: '실제 환경 검증', desc: '실제 환경 또는 비모의 근거로 독립 해결', locked: true, reason: 'L3 잠김 · 실제 환경 검증 근거 없음(모의 환경 성공만 있음)' },
        { level: 'L2', label: '독립 수행 (모의)', desc: '힌트 없이(H0) 원인·관측·검증 근거 제시', locked: false, active: true },
        { level: 'L1', label: '도움 받음 수행', desc: '힌트(H1~H4)를 받아 단계를 통과함', locked: false, active: true },
        { level: 'L0', label: '독립 시도 미달', desc: '시도했으나 핵심 논리를 재구성하지 못함', locked: false, active: true }
      ],
      reviewTask: {
        title: '반증 관측 설계: 가설이 틀렸을 때 보일 관측 2가지 쓰기',
        origin: 'EX-01 · 시도 1 · 반증 관측 설계',
        createdAt: '12/15',
        status: '대기',
        note: '일정 추천의 복습 후보 (날짜 자동 배정은 후속 범위)'
      }
    },
    attempt1Archive: {
      attemptId: 'EX-01-att-1',
      label: 'EX-01 · 시도 1 (12/15 07:51–08:28 · 최종 평가 완료)',
      events: [
        {
          id: 'a1-e1',
          time: '07:53',
          lane: 'mentor',
          kind: 'hypothesis',
          speaker: '연습생 · 증상 파악 / 가설 수립 (L2 · 독립 수행)',
          label: '증상 요약 및 가설',
          text: '경보(/var 92% · 웹 응답 지연)를 요약하고 "로그 파일이 디스크를 채우고 있다"는 가설을 독립으로 수립함.'
        },
        {
          id: 'a1-e2',
          time: '07:56',
          lane: 'mentor',
          kind: 'obs',
          speaker: '연습생 · 반증 관측 설계 (L0 · 복습 과제 근거)',
          label: '예상 관측 답변 (반증 조건 누락)',
          text: '"로그 디렉터리 용량이 크다"는 예상 관측만 제출했고, 가설이 틀렸을 때 나타날 반증 관측 조건을 재구성하지 못함.'
        },
        {
          id: 'a1-e3',
          time: '07:58',
          lane: 'terminal',
          kind: 'command',
          speaker: 'ex01-web-1$ df -h /var',
          label: '가상 터미널 · 읽기 전용 관측',
          output: 'Filesystem  Size  Used Avail Use% Mounted on\n/dev/vdb1    40G   37G  3.0G  92% /var'
        },
        {
          id: 'a1-e4',
          time: '08:00',
          lane: 'terminal',
          kind: 'command',
          speaker: 'ex01-web-1$ du -sh /var/log/*',
          label: '안전한 복구 (L1 · 도움 받음 H3 근거)',
          output: '18G   /var/log/app.log\n1.2G  /var/log/syslog',
          note: '시도 1 복구 단계에서 H3 명령 힌트와 함께 기록된 근거(진행 중 시도 2 기록과 분리됨).'
        },
        {
          id: 'a1-e5',
          time: '08:01',
          lane: 'mentor',
          kind: 'hint',
          speaker: '힌트 H2 · 관측 대상 (관측 대상 선택 L1 근거)',
          label: '힌트 사용 기록',
          text: '힌트 H2 기록됨(독립 해결 제외 · 관측 대상 선택 L1 이하): 로그 크기 외의 점유 원인을 함께 점검하도록 안내.'
        },
        {
          id: 'a1-e6',
          time: '08:28',
          lane: 'mentor',
          kind: 'checkpoint',
          speaker: '평가 완료 기록 (읽기 전용)',
          label: '시도 1 최종 평가 확정',
          text: '최고 힌트 H3 · 독립 해결 아님 · 검증 개념 근거 없음(미평가). 이전 시도 기록은 수정할 수 없습니다.'
        }
      ]
    }
  };

  /* ========================================================================
     2. Interactive Runtime State (Shared across A, B, C)
     ======================================================================== */
  var state = {
    dir: 'a',
    screen: 'home',
    viewport: window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'pc',
    screenState: 'default',
    labFilter: 'all',
    labViewA: 'table',
    aMobilePane: 'mentor',
    aMobileTimelineOpen: false,
    bWsTab: 'mentor',
    bUnread: { mentor: 0, terminal: 1, incident: 0, timeline: 0 },
    cFlowDir: 'up', // 'up' (original Labanotation) | 'down' (comparison)
    cSelectedBeatId: 'tl-5',
    timelineFilter: 'all',
    saveTime: '08:04',
    elapsed: '12:40 / 25:00',
    highestHint: 'H2',
    activeAttemptId: 'EX-01-att-2',
    draftsByAttempt: {
      'EX-01-att-2': {
        mentorDraft: '',
        terminalDraft: '',
        memoDraft: ''
      }
    },
    memoAsHypothesis: false,
    highlightedTargetId: null,
    lastFocusedBeforeOverlay: null,
    lastReturnConceptId: null,
    lastReturnFrameId: null,
    overlay: null,
    mentorMessages: [
      {
        id: 'm-1',
        tlId: 'tl-1',
        speaker: '연습생',
        role: 'user',
        time: '07:53',
        text: '가설: 로그 파일이 급증해 /var 디스크를 채우고 있다고 봅니다.'
      },
      {
        id: 'm-2',
        tlId: 'tl-2',
        speaker: '멘토',
        role: 'mentor',
        time: '07:56',
        text: '로그 디렉터리 용량이 크다는 예상 관측을 세우셨습니다. 우선 가상 터미널에서 용량 분포를 확인해 보세요.'
      },
      {
        id: 'm-3',
        tlId: 'tl-5',
        speaker: '힌트 H2 · 관측 대상',
        role: 'hint',
        hintLevel: 'H2',
        time: '08:01',
        text: '힌트 기록됨(독립 해결 제외 · 관측 대상 선택 L1 이하): 가설이 맞는지뿐 아니라, 삭제된 파일이 열려 있는 경우처럼 로그 크기만으로 설명되지 않는 상황도 구분해 보세요.'
      },
      {
        id: 'm-4',
        tlId: 'tl-current',
        speaker: '멘토',
        role: 'mentor',
        current: true,
        time: '08:04',
        text: '세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?'
      }
    ],
    terminalBlocks: [
      {
        id: 't-1',
        tlId: 'tl-3',
        time: '07:58',
        cmd: 'df -h /var',
        status: '성공',
        statusKind: 'ok',
        output: 'Filesystem  Size  Used Avail Use% Mounted on\n/dev/vdb1    40G   37G  3.0G  92% /var'
      },
      {
        id: 't-2',
        tlId: 'tl-4',
        time: '08:00',
        cmd: 'du -sh /var/log/*',
        status: '성공',
        statusKind: 'ok',
        output: '18G   /var/log/app.log\n1.2G  /var/log/syslog'
      },
      {
        id: 't-3',
        tlId: 'tl-cmd-unsup',
        time: '08:02',
        cmd: 'kubectl get pods',
        status: '미지원',
        statusKind: 'unsupported',
        unsupportedCmd: 'kubectl',
        output: ''
      }
    ],
    timeline: [
      { id: 'tl-1', time: '07:53', kind: 'hypothesis', label: '가설', text: '로그 파일이 디스크를 채우고 있다', lane: 'mentor', targetId: 'm-1' },
      { id: 'tl-2', time: '07:56', kind: 'obs', label: '예상 관측', text: '로그 디렉터리 용량이 크다', lane: 'mentor', targetId: 'm-2' },
      { id: 'tl-3', time: '07:58', kind: 'command', label: '명령', text: 'df -h /var', lane: 'terminal', targetId: 't-1' },
      { id: 'tl-4', time: '08:00', kind: 'command', label: '명령', text: 'du -sh /var/log/*', lane: 'terminal', targetId: 't-2' },
      { id: 'tl-5', time: '08:01', kind: 'hint', label: '힌트 H2', text: '관측 대상 힌트 사용', lane: 'mentor', targetId: 'm-3' },
      { id: 'tl-cmd-unsup', time: '08:02', kind: 'command', label: '미지원 명령', text: 'kubectl get pods (미지원)', lane: 'terminal', targetId: 't-3' },
      { id: 'tl-6', time: '08:03', kind: 'memo', label: '메모', text: 'app.log가 가장 큼, 회전 설정 확인 필요', lane: 'mentor', targetId: 'm-4' }
    ]
  };

  var DIRECTION_META = {
    a: {
      name: '방향 A · 루트 보드',
      brief: '실내 암장 루트 태그 · 밝은 콘크리트 회색 바탕 · PC 좌측 레일 / 모바일 하단 탭 · 작업 공간 3단 고정 분할'
    },
    b: {
      name: '방향 B · 야간 노선도',
      brief: '역사 법랑 노선도 · 짙은 남색 바탕 + 4색 역할 노선 · 상단 바 + 학습 단계 노선 띠 · 작업 공간 탭 전환 단일 패널'
    },
    c: {
      name: '방향 C · 세로 악보',
      brief: '무용 기보 악보 · 흰 바탕 단색 먹선 + 채움 패턴 · 얇은 상단 바 + Ctrl+K 명령 팔레트 · 시간축 양쪽 대칭 보표'
    }
  };

  var STATE_OPTIONS = {
    home: [
      { id: 'default', label: '이어하기 (기본)' },
      { id: 'empty', label: '빈 상태 (신규 추천)' },
      { id: 'unrestorable', label: '복원 불가 경고' }
    ],
    labs: [
      { id: 'default', label: '전체 5건 (기본)' },
      { id: 'empty-filter', label: '빈 필터 결과' }
    ],
    workspace: [
      { id: 'default', label: '진행 중 (기본)' },
      { id: 'offline', label: '오프라인 저장' },
      { id: 'open-hint', label: '힌트 시트 열기' },
      { id: 'open-impact', label: '영향 확인 대화상자' }
    ],
    eval: [
      { id: 'default', label: '최종 평가 (EX-01)' },
      { id: 'unassessed', label: '미평가 상태 (EX-05)' }
    ]
  };

  /* ========================================================================
     3. Authored Inline SVG Icons (Zero Emoji / Zero Unicode Icon Hacks)
     ======================================================================== */
  var ICONS = {
    home: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 9.5L10 3.5l7 6V16.5H12.5v-4.5h-5v4.5H3V9.5z"/></svg>',
    list: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 5.5h12M4 10h12M4 14.5h12"/></svg>',
    work: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M7.5 3.5v13"/></svg>',
    eval: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 15.5V9.5M10 15.5V5.5M16 15.5V11.5M2.5 16.5h15"/></svg>',
    review: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4.5 10a5.5 5.5 0 1 1 1.6 3.9"/><path d="M4.5 14.5V10H9"/></svg>',
    history: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M10 6.5V10l2.5 1.5"/></svg>',
    alert: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M10 3L2.5 16h15L10 3z"/><path d="M10 8v3.5M10 14h.01"/></svg>',
    terminal: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M6 8l2.5 2L6 12M10.5 12H14"/></svg>',
    mentor: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3.5 4.5h13v9h-7l-3.5 2.5v-2.5h-2.5v-9z"/></svg>',
    timeline: '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 3.5v13"/><circle cx="5" cy="6" r="1.5" fill="currentColor"/><circle cx="5" cy="10" r="1.5" fill="currentColor"/><circle cx="5" cy="14" r="1.5" fill="currentColor"/><path d="M9 6h7M9 10h6M9 14h5"/></svg>',
    lock: '<svg class="icon icon-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="4.5" y="9" width="11" height="8" rx="1"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>',
    search: '<svg class="icon icon-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="9" cy="9" r="5"/><path d="M13 13l3.5 3.5"/></svg>',
    check: '<svg class="icon icon-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>',
    hint: '<svg class="icon icon-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M10 3a5 5 0 0 0-3 9v1.5h6V12a5 5 0 0 0-3-9z"/><path d="M7.5 16.5h5"/></svg>',
    arrowRight: '<svg class="icon icon-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 10h12M11.5 5.5L16 10l-4.5 4.5"/></svg>'
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function statusBadgeHtml(status, label) {
    var cls = 'badge ';
    var glyph = '';
    if (status === 'in-progress') {
      cls += 'badge-in-progress';
      glyph = '<svg class="icon icon-sm" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="currentColor"/></svg>';
    } else if (status === 'review') {
      cls += 'badge-review';
      glyph = '<svg class="icon icon-sm" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="6" cy="6" r="4"/><circle cx="6" cy="6" r="1.5" fill="currentColor"/></svg>';
    } else if (status === 'unassessed') {
      cls += 'badge-unassessed';
      glyph = '<svg class="icon icon-sm" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2" aria-hidden="true"><rect x="2" y="2" width="8" height="8"/></svg>';
    } else if (status === 'assessed') {
      cls += 'badge-assessed';
      glyph = '<svg class="icon icon-sm" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M2.5 6.5L5 9l4.5-5.5"/></svg>';
    } else {
      cls += 'badge-new';
      glyph = '<svg class="icon icon-sm" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2.5" y="2.5" width="7" height="7"/></svg>';
    }
    return '<span class="' + cls + '">' + glyph + '<span>' + esc(label) + '</span></span>';
  }

  function levelBadgeHtml(level) {
    if (level === '미평가') {
      return statusBadgeHtml('unassessed', '미평가');
    }
    if (level === 'L0') {
      return '<span class="badge badge-danger">' + ICONS.alert + '<span>L0</span></span>';
    }
    if (level === 'L1') {
      return '<span class="badge badge-hint">' + ICONS.hint + '<span>L1</span></span>';
    }
    return '<span class="badge badge-assessed">' + ICONS.check + '<span>' + esc(level) + '</span></span>';
  }

  function saveStatusHtml() {
    if (state.screenState === 'offline') {
      return '<span class="save-status is-offline" role="status">오프라인 · 기기에 보관 중(답 2개)</span>';
    }
    return '<span class="save-status" role="status">' + ICONS.check + '<span>저장됨 ' + esc(state.saveTime) + '</span></span>';
  }

  function routeTagHtml(id, grade, tapeClass, hintText) {
    var styleText = hintText === 'H0' ? 'H0 온사이트' : (hintText ? hintText + ' 베타' : grade);
    return (
      '<span class="a-route-tag">' +
      '<span class="a-route-tape ' + esc(tapeClass) + '" aria-hidden="true"></span>' +
      '<span class="a-route-tag-code">' + esc(id) + '</span>' +
      '<span class="a-route-tag-grade">' + esc(grade) + (hintText ? ' · ' + esc(styleText) : '') + '</span>' +
      '</span>'
    );
  }

  function getFilteredLabs() {
    if (state.screenState === 'empty-filter') {
      return [];
    }
    if (state.labFilter === 'all') return DATA.labs;
    return DATA.labs.filter(function (l) { return l.status === state.labFilter; });
  }

  function getFilteredTimeline() {
    if (state.timelineFilter === 'all') return state.timeline;
    return state.timeline.filter(function (item) {
      return item.kind === state.timelineFilter;
    });
  }

  function showToast(msg) {
    var existing = document.querySelector('.live-toast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.className = 'live-toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 3200);
  }

  /* ========================================================================
     4. Shared Content Fragments (Incident, Mentor, Terminal, Timeline, Memo)
     ======================================================================== */
  function renderIncidentDl() {
    var inc = DATA.incident;
    return (
      '<dl class="incident-dl">' +
      '<dt>제목</dt><dd><strong>' + esc(inc.title) + '</strong></dd>' +
      '<dt>심각도</dt><dd>' + esc(inc.severity) + '</dd>' +
      '<dt>경보</dt><dd>' + esc(inc.alert) + '</dd>' +
      '<dt>증상</dt><dd>' + esc(inc.symptom) + '</dd>' +
      '<dt>영향</dt><dd>' + esc(inc.impact) + '</dd>' +
      '<dt>시작 시각</dt><dd class="mono">' + esc(inc.startedAt) + '</dd>' +
      '<dt>호스트</dt><dd class="mono">' + esc(inc.host) + '</dd>' +
      '</dl>'
    );
  }

  function renderMentorLogHtml(prefix) {
    return (
      '<div class="mentor-log" role="log" aria-live="polite" aria-label="멘토 대화 기록">' +
      state.mentorMessages.map(function (m) {
        var cls = 'mentor-msg';
        if (m.role === 'user') cls += ' is-user';
        if (m.role === 'hint') cls += ' is-hint-card';
        if (m.current) cls += ' is-current';
        if (state.highlightedTargetId === m.id) cls += ' is-highlighted';
        return (
          '<article class="' + cls + '" data-target-id="' + esc(prefix + '-' + m.id) + '" data-raw-id="' + esc(m.id) + '">' +
          '<div class="mentor-msg-head">' +
          '<span class="mentor-speaker">' + esc(m.speaker) + '</span>' +
          '<span>' +
          (m.current ? '<span class="badge badge-in-progress" style="margin-right:6px;">지금 질문</span>' : '') +
          '<span class="mentor-time">' + esc(m.time) + '</span>' +
          '</span>' +
          '</div>' +
          '<p class="mentor-text">' + esc(m.text) + '</p>' +
          '</article>'
        );
      }).join('') +
      '</div>'
    );
  }

  function getDraft(key) {
    var bucket = state.draftsByAttempt[state.activeAttemptId];
    return bucket ? (bucket[key] || '') : '';
  }

  function setDraft(key, val) {
    if (!state.draftsByAttempt[state.activeAttemptId]) {
      state.draftsByAttempt[state.activeAttemptId] = { mentorDraft: '', terminalDraft: '', memoDraft: '' };
    }
    state.draftsByAttempt[state.activeAttemptId][key] = val;
  }

  // Both frames show the active attempt. Only the edited field writes to its draft.
  function updateDraft(source, composing) {
    var key = source.getAttribute('data-bind');
    setDraft(key, source.value);
    if (composing || state.viewport !== 'both') return;

    // Never rewrite the editor itself: doing so can reset its caret or interrupt IME.
    document.querySelectorAll('.viewport-frame [data-bind="' + key + '"]').forEach(function (peer) {
      if (peer !== source && peer.value !== source.value) peer.value = source.value;
    });
  }

  function renderMentorComposerHtml() {
    var isOffline = state.screenState === 'offline';
    return (
      '<form class="composer" data-action="mentor-submit">' +
      '<label style="font-size:12px;font-weight:700;color:var(--text-secondary);">멘토 질문에 답하기 (Enter 제출 · Shift+Enter 줄바꿈)' +
      '<textarea class="composer-input" style="margin-top:6px;font-weight:400;" rows="2" placeholder="가설이 틀렸을 때 보일 반증 관측을 적어 보세요…" data-bind="mentorDraft">' + esc(getDraft('mentorDraft')) + '</textarea>' +
      '</label>' +
      '<div class="composer-actions">' +
      '<button type="button" class="btn btn-sm" data-open-overlay="hint" aria-label="힌트 요청, 현재 단계 반증 관측">' + ICONS.hint + '<span>힌트 요청</span></button>' +
      '<button type="submit" class="btn btn-sm btn-primary">' + (isOffline ? '기기에 보관' : '답 제출') + '</button>' +
      '</div>' +
      '</form>'
    );
  }

  function renderTerminalHtml(prefix) {
    return (
      '<section class="terminal-panel" role="region" aria-label="가상 터미널" data-landmark="가상 터미널">' +
      '<div class="terminal-head">' +
      '<span class="terminal-badge">가상 터미널 · EX-01</span>' +
      '<span class="terminal-trap-hint">Esc 후 Tab으로 이동</span>' +
      '</div>' +
      '<div class="terminal-blocks">' +
      state.terminalBlocks.map(function (b) {
        var cls = 'term-block';
        if (b.statusKind === 'unsupported') cls += ' is-unsupported';
        if (state.highlightedTargetId === b.id) cls += ' is-highlighted';
        return (
          '<div class="' + cls + '" tabindex="0" data-target-id="' + esc(prefix + '-' + b.id) + '" data-raw-id="' + esc(b.id) + '">' +
          '<div class="term-block-meta">' +
          '<span class="term-cmd-line">ex01-web-1$ ' + esc(b.cmd) + '</span>' +
          '<span>' + esc(b.time) + ' · ' + esc(b.status) + '</span>' +
          '</div>' +
          (b.statusKind === 'unsupported'
            ? '<div class="term-unsupported-msg"><span>[미지원] 이 Lab의 가상 터미널은 <code>' + esc(b.unsupportedCmd) + '</code>을 지원하지 않습니다.</span>' +
              '<button type="button" class="btn btn-sm" data-open-overlay="supported-cmds">지원 명령 보기</button></div>'
            : '<pre class="term-output">' + esc(b.output) + '</pre>') +
          '</div>'
        );
      }).join('') +
      '</div>' +
      '<form class="term-input-row" data-action="term-submit">' +
      '<span class="term-prompt" aria-hidden="true">ex01-web-1$</span>' +
      '<input type="text" class="term-input" aria-label="가상 터미널 명령 입력" placeholder="예: ls /var/log 또는 systemctl restart app" value="' + esc(getDraft('terminalDraft')) + '" data-bind="terminalDraft">' +
      '<button type="submit" class="btn btn-sm">실행</button>' +
      '</form>' +
      '</section>'
    );
  }

  function renderTimelineHtml() {
    var filters = [
      { id: 'all', label: '전체' },
      { id: 'hypothesis', label: '가설' },
      { id: 'command', label: '명령' },
      { id: 'hint', label: '힌트' },
      { id: 'memo', label: '메모' }
    ];
    var list = getFilteredTimeline();
    return (
      '<div>' +
      '<div class="filter-chips" style="margin-bottom:8px;">' +
      filters.map(function (f) {
        return '<button type="button" class="chip' + (state.timelineFilter === f.id ? ' is-active' : '') + '" data-tl-filter="' + f.id + '" style="padding:3px 8px;font-size:12px;">' + f.label + '</button>';
      }).join('') +
      '</div>' +
      '<ul class="timeline-list">' +
      list.map(function (item) {
        return (
          '<li><button type="button" class="timeline-item-btn" data-jump-target="' + esc(item.targetId) + '" data-jump-lane="' + esc(item.lane) + '">' +
          '<span class="timeline-time">' + esc(item.time) + '</span>' +
          '<span><strong>' + esc(item.label) + '</strong> · ' + esc(item.text) + '</span>' +
          '</button></li>'
        );
      }).join('') +
      '</ul>' +
      '</div>'
    );
  }

  function renderMemoFormHtml() {
    return (
      '<form class="memo-form" data-action="memo-submit">' +
      '<div class="memo-row">' +
      '<input type="text" class="memo-input" aria-label="짧은 메모 입력" placeholder="관측 메모를 남기면 자동 저장됩니다" value="' + esc(getDraft('memoDraft')) + '" data-bind="memoDraft">' +
      '<button type="submit" class="btn btn-sm">추가</button>' +
      '</div>' +
      '<label class="memo-check">' +
      '<input type="checkbox" data-bind-check="memoAsHypothesis"' + (state.memoAsHypothesis ? ' checked' : '') + '>' +
      '<span>가설로 표시해 타임라인에 기록</span>' +
      '</label>' +
      '</form>'
    );
  }

  function renderFilterChipsHtml() {
    var counts = {
      all: DATA.labs.length,
      'in-progress': 1,
      review: 1,
      unassessed: 1,
      assessed: 1,
      new: 1
    };
    var items = [
      { id: 'all', label: '전체' },
      { id: 'in-progress', label: '진행 중' },
      { id: 'review', label: '복습 대기' },
      { id: 'unassessed', label: '미평가' },
      { id: 'assessed', label: '평가됨' },
      { id: 'new', label: '신규' }
    ];
    return (
      '<div class="filter-chips" role="group" aria-label="Lab 상태 필터">' +
      items.map(function (it) {
        var active = state.screenState !== 'empty-filter' && state.labFilter === it.id;
        return (
          '<button type="button" class="chip' + (active ? ' is-active' : '') + '" data-lab-filter="' + it.id + '">' +
          '<span>' + it.label + '</span>' +
          '<span class="chip-count">' + counts[it.id] + '</span>' +
          '</button>'
        );
      }).join('') +
      '</div>'
    );
  }

  /* ========================================================================
     5. DIRECTION A — 루트 보드 (Left Rail PC / Bottom Tabs Mobile / 3-Col Split)
     ======================================================================== */
  function renderDirectionA(isMobile) {
    var navItems = [
      { id: 'home', label: '홈', icon: ICONS.home },
      { id: 'labs', label: 'Lab 목록', icon: ICONS.list },
      { id: 'workspace', label: '작업 공간', icon: ICONS.work },
      { id: 'eval', label: '평가 결과', icon: ICONS.eval }
    ];

    var bodyHtml = '';
    if (state.screen === 'home') bodyHtml = renderAHome(isMobile);
    else if (state.screen === 'labs') bodyHtml = renderALabs(isMobile);
    else if (state.screen === 'workspace') bodyHtml = renderAWorkspace(isMobile);
    else bodyHtml = renderAEval(isMobile);

    if (isMobile) {
      return (
        '<div class="proto-app theme-a a-shell-mobile">' +
        '<header class="a-mobile-top">' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
        '<span class="a-brand-mark" aria-hidden="true">DG</span>' +
        '<strong style="font-size:16px;">DevOps Gym</strong>' +
        '</div>' +
        '<span class="virtual-tag">가상 예시</span>' +
        '</header>' +
        '<div class="a-mobile-body">' + bodyHtml + '</div>' +
        '<nav class="a-bottom-tabs" aria-label="모바일 하단 탐색">' +
        navItems.map(function (n) {
          return (
            '<button type="button" class="a-bottom-tab' + (state.screen === n.id ? ' is-active' : '') + '" data-nav-screen="' + n.id + '">' +
            n.icon + '<span>' + n.label + '</span></button>'
          );
        }).join('') +
        '</nav>' +
        '</div>'
      );
    }

    return (
      '<div class="proto-app theme-a a-shell-pc">' +
      '<aside class="a-rail" aria-label="좌측 탐색 레일">' +
      '<div>' +
      '<div class="a-brand">' +
      '<span class="a-brand-mark" aria-hidden="true">DG</span>' +
      '<div><div class="a-brand-name">DevOps Gym</div><div style="font-size:12px;color:var(--text-secondary);">루트 보드 시안</div></div>' +
      '</div>' +
      '<nav class="a-nav" style="margin-top:16px;" aria-label="주 화면 탐색">' +
      navItems.map(function (n) {
        return (
          '<button type="button" class="a-nav-btn' + (state.screen === n.id ? ' is-active' : '') + '" data-nav-screen="' + n.id + '">' +
          '<span class="a-nav-btn-left">' + n.icon + '<span>' + n.label + '</span></span>' +
          (n.id === 'labs' ? '<span class="mono" style="font-size:12px;">5</span>' : '') +
          '</button>'
        );
      }).join('') +
      '<button type="button" class="a-nav-btn" data-open-overlay="review-preview">' +
      '<span class="a-nav-btn-left">' + ICONS.review + '<span>복습 과제</span></span>' +
      '<span class="mono" style="font-size:12px;">2</span>' +
      '</button>' +
      '</nav>' +
      '</div>' +
      '<div class="a-rail-footer">' +
      '<div><strong>' + DATA.user + '</strong> · ' + DATA.todayLabel + '</div>' +
      '<div>' + DATA.nextSchedule + '</div>' +
      '<div><span class="virtual-tag">가상 예시 데이터</span></div>' +
      '</div>' +
      '</aside>' +
      '<div class="a-main' + (state.screen === 'workspace' ? ' a-main-workspace' : '') + '">' + bodyHtml + '</div>' +
      '</div>'
    );
  }

  function renderAHome(isMobile) {
    var primaryCard = '';
    if (state.screenState === 'empty') {
      primaryCard = (
        '<section class="a-panel" aria-label="오늘의 추천 시작">' +
        routeTagHtml('EX-04', '신규 추천', 'is-new', 'H0') +
        '<h2 class="a-hero-title">DNS 응답 지연</h2>' +
        '<p style="margin:0 0 16px;color:var(--text-secondary);">아직 시작한 Lab이 없습니다. 추천 Lab으로 25분 세션을 시작해 보세요.</p>' +
        '<button type="button" class="btn btn-primary" data-open-overlay="impact-start-new">EX-04 시작</button>' +
        '</section>'
      );
    } else if (state.screenState === 'unrestorable') {
      primaryCard = (
        '<section class="a-panel" aria-label="복원 불가 이어하기 카드">' +
        '<div class="notice-banner is-danger" style="margin-bottom:16px;">' +
        '<span><strong>환경을 복원할 수 없습니다</strong> · EX-01 시도 2의 답변·힌트·메모 기록은 보존되어 있습니다.</span>' +
        '</div>' +
        routeTagHtml('EX-01 · 시도 2', '반증 관측', 'is-hint', state.highestHint) +
        '<h2 class="a-hero-title">디스크 사용률 경고</h2>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">' +
        '<button type="button" class="btn btn-primary" data-open-overlay="unrestorable">상황 보기</button>' +
        '<button type="button" class="btn" data-nav-screen="eval">이전 평가 보기</button>' +
        '</div>' +
        '</section>'
      );
    } else {
      primaryCard = (
        '<section class="a-panel" aria-label="진행 중 Lab 이어하기">' +
        '<div class="a-hero-head">' +
        '<div>' +
        routeTagHtml('EX-01 · 시도 2', '가설 → 반증 관측', 'is-progress', state.highestHint) +
        '<h2 class="a-hero-title">디스크 사용률 경고</h2>' +
        '</div>' +
        '<div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
        '<span class="time-budget" aria-label="12분 40초 경과, 권장 25분">' + state.elapsed + '</span>' +
        saveStatusHtml() +
        '</div>' +
        '</div>' +
        '<div class="a-quote-box">' +
        '<div class="a-quote-label">마지막 멘토 질문</div>' +
        '<p class="a-quote-text">“세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?”</p>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-primary" data-nav-screen="workspace" aria-label="EX-01 이어하기">EX-01 이어하기 ' + ICONS.arrowRight + '</button>' +
        '<button type="button" class="btn btn-ghost" data-nav-screen="labs">다른 Lab 보기 (5건)</button>' +
        '</div>' +
        '</section>'
      );
    }

    var secondaryGrid = (
      '<section class="a-home-secondary" style="' + (isMobile ? 'grid-template-columns:1fr;' : '') + '" aria-label="보조 학습 현황">' +
      '<div class="a-panel a-panel-compact">' +
      '<div style="margin-bottom:8px;">' + statusBadgeHtml('review', '복습 대기 · 2') + '</div>' +
      '<h3 style="margin:0 0 6px;font-size:16px;">반증 관측 설계 외 1건</h3>' +
      '<p style="margin:0 0 12px;font-size:13px;color:var(--text-secondary);">EX-03 인증서 만료 임박 경보 · EX-01 시도 1 근거</p>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="review-preview">복습 과제 열기</button>' +
      '</div>' +
      '<div class="a-panel a-panel-compact">' +
      '<div style="margin-bottom:8px;">' + statusBadgeHtml('assessed', '최근 평가 · L2') + '</div>' +
      '<h3 style="margin:0 0 6px;font-size:16px;">EX-01 · 시도 1 최종 평가</h3>' +
      '<p style="margin:0 0 12px;font-size:13px;color:var(--text-secondary);">독립 해결 아님 · 최고 힌트 H3 · L0 1건</p>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="eval">평가 근거 보기</button>' +
      '</div>' +
      '<div class="a-panel a-panel-compact">' +
      '<div style="margin-bottom:8px;">' + statusBadgeHtml('new', '일정 추천') + '</div>' +
      '<h3 style="margin:0 0 6px;font-size:16px;">' + DATA.nextSchedule + '</h3>' +
      '<p style="margin:0 0 12px;font-size:13px;color:var(--text-secondary);">월·수·금 오전 25분 권장 · 시작 확인 전 세션 미생성</p>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="labs">Lab 목록 열기</button>' +
      '</div>' +
      '</section>'
    );

    var metricText = state.screenState === 'empty'
      ? '평가된 시도가 아직 없습니다'
      : '독립 해결 ' + DATA.metrics.independent + ' / 평가된 시도 ' + DATA.metrics.assessedTotal + ' (미평가 ' + DATA.metrics.unassessedExcluded + '건 분모 제외)';

    return (
      '<div class="a-page-head">' +
      '<h2 class="a-page-title">오늘의 루트</h2>' +
      '<span style="font-size:13px;color:var(--text-secondary);">' + DATA.todayLabel + '</span>' +
      '</div>' +
      primaryCard +
      secondaryGrid +
      '<div class="a-metric-bar" aria-label="독립 해결률 요약">' +
      '<span><strong>독립 해결률 요약</strong> · H0 + 원인 식별 + 안전 복구 + 검증 완료 기준</span>' +
      '<span class="mono" style="font-weight:700;">' + metricText + '</span>' +
      '</div>'
    );
  }

  function renderALabs(isMobile) {
    var labs = getFilteredLabs();
    var viewToggle = !isMobile
      ? '<div class="segmented" role="group" aria-label="보기 전환">' +
        '<button type="button" class="seg-btn' + (state.labViewA === 'table' ? ' is-active' : '') + '" data-a-labview="table">표 보기</button>' +
        '<button type="button" class="seg-btn' + (state.labViewA === 'grid' ? ' is-active' : '') + '" data-a-labview="grid">태그 그리드</button>' +
        '</div>'
      : '';

    var listHtml = '';
    if (labs.length === 0) {
      listHtml = (
        '<div class="empty-box">' +
        '<p style="margin:0;font-weight:600;">‘복습 대기’ 조건에 맞는 Lab이 없습니다.</p>' +
        '<button type="button" class="btn btn-sm btn-primary" data-reset-filter="true">필터 해제</button>' +
        '</div>'
      );
    } else if (isMobile || state.labViewA === 'grid') {
      listHtml = (
        '<div class="lab-grid' + (isMobile ? ' is-mobile' : '') + '">' +
        labs.map(function (l) {
          var tape = l.status === 'in-progress' ? 'is-progress' : (l.status === 'review' ? 'is-review' : (l.status === 'assessed' ? 'is-assessed' : (l.status === 'unassessed' ? 'is-unassessed' : 'is-new')));
          return (
            '<article class="lab-cell">' +
            '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            routeTagHtml(l.id, l.grade, tape, l.hint) +
            statusBadgeHtml(l.status, l.statusLabel) +
            '</div>' +
            '<h3 style="margin:0 0 4px;font-size:16px;">' + esc(l.name) + '</h3>' +
            '<p style="margin:0;font-size:13px;color:var(--text-secondary);">' + esc(l.summary) + '</p>' +
            '</div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">' +
            '<button type="button" class="btn btn-sm btn-primary" data-lab-action="' + esc(l.actionTarget) + '" aria-label="' + esc(l.id + ' ' + l.name + ', ' + l.statusLabel + ', ' + l.action) + '">' + esc(l.action) + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-nav-screen="eval">시도 이력</button>' +
            '</div>' +
            '</article>'
          );
        }).join('') +
        '</div>'
      );
    } else {
      listHtml = (
        '<div class="data-table-wrap">' +
        '<table class="data-table">' +
        '<thead><tr>' +
        '<th scope="col" aria-sort="ascending">루트 태그</th>' +
        '<th scope="col">Lab 이름</th>' +
        '<th scope="col">상태</th>' +
        '<th scope="col">최근 시도 요약</th>' +
        '<th scope="col">주 행동</th>' +
        '</tr></thead>' +
        '<tbody>' +
        labs.map(function (l) {
          var tape = l.status === 'in-progress' ? 'is-progress' : (l.status === 'review' ? 'is-review' : (l.status === 'assessed' ? 'is-assessed' : (l.status === 'unassessed' ? 'is-unassessed' : 'is-new')));
          return (
            '<tr>' +
            '<td>' + routeTagHtml(l.id, l.grade, tape, l.hint) + '</td>' +
            '<td><strong>' + esc(l.name) + '</strong></td>' +
            '<td>' + statusBadgeHtml(l.status, l.statusLabel) + '</td>' +
            '<td style="color:var(--text-secondary);font-size:13px;">' + esc(l.summary) + ' · ' + esc(l.date) + '</td>' +
            '<td><div style="display:flex;align-items:center;gap:6px;">' +
            '<button type="button" class="btn btn-sm btn-primary" data-lab-action="' + esc(l.actionTarget) + '" aria-label="' + esc(l.id + ' ' + l.name + ', ' + l.statusLabel + ', ' + l.action) + '">' + esc(l.action) + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-nav-screen="eval">이력</button>' +
            '</div></td>' +
            '</tr>'
          );
        }).join('') +
        '</tbody></table></div>'
      );
    }

    return (
      '<div class="a-page-head">' +
      '<h2 class="a-page-title">Lab 목록</h2>' +
      viewToggle +
      '</div>' +
      '<div class="filter-bar">' + renderFilterChipsHtml() + '</div>' +
      listHtml
    );
  }

  function renderAWorkspace(isMobile) {
    var offlineBanner = state.screenState === 'offline'
      ? '<div class="notice-banner is-offline"><span>오프라인 · 기기에 보관 중(답 2개). 오프라인 중에는 중간 평가·시도 종료가 비활성화됩니다.</span><button type="button" class="btn btn-sm" data-set-state="default">다시 시도</button></div>'
      : '';

    var headerHtml = (
      '<div class="a-ws-header">' +
      '<div class="a-ws-top">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      routeTagHtml('EX-01 · 시도 2', '디스크 사용률 경고', 'is-progress', state.highestHint) +
      saveStatusHtml() +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<span class="time-budget" aria-label="12분 40초 경과, 권장 25분">' + state.elapsed + '</span>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="eval"' + (state.screenState === 'offline' ? ' disabled title="오프라인 중 비활성"' : '') + '>중간 평가</button>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="impact-stop"' + (state.screenState === 'offline' ? ' disabled' : '') + '>시도 중단</button>' +
      '</div>' +
      '</div>' +
      '<div class="a-step-row" aria-label="진행 단계">' +
      DATA.stages.map(function (st, idx) {
        var cls = 'a-step-pill' + (idx < DATA.currentStageIndex ? ' is-done' : (idx === DATA.currentStageIndex ? ' is-current' : ''));
        return '<span class="' + cls + '">' + esc(st) + '</span>';
      }).join('') +
      '</div>' +
      '</div>'
    );

    if (isMobile) {
      var pane = '';
      if (state.aMobilePane === 'incident') {
        pane = '<section class="a-col-box" role="region" aria-label="인시던트 정보"><div class="a-box-head"><h3 class="a-box-title">' + ICONS.alert + '<span>인시던트 공개 정보</span></h3></div><div class="a-box-body">' + renderIncidentDl() + '</div></section>';
      } else if (state.aMobilePane === 'terminal') {
        pane = renderTerminalHtml('am');
      } else {
        pane = (
          '<section class="a-col-box" role="region" aria-label="타임라인 접이식 띠">' +
          '<button type="button" class="a-box-head" style="width:100%;border:0;text-align:left;" data-toggle-am-tl="true">' +
          '<span class="a-box-title">' + ICONS.timeline + '<span>타임라인 (' + state.timeline.length + '건)</span></span>' +
          '<span style="font-size:12px;color:var(--text-link);">' + (state.aMobileTimelineOpen ? '접기' : '펼치기') + '</span>' +
          '</button>' +
          (state.aMobileTimelineOpen ? '<div class="a-box-body">' + renderTimelineHtml() + '</div>' : '') +
          '</section>' +
          '<section class="a-col-box" role="region" aria-label="멘토"><div class="a-box-head"><h3 class="a-box-title">' + ICONS.mentor + '<span>멘토</span></h3></div><div class="a-box-body">' +
          renderMentorLogHtml('am') + renderMentorComposerHtml() +
          '</div></section>' +
          '<section class="a-col-box" role="region" aria-label="메모"><div class="a-box-head"><h3 class="a-box-title">메모</h3></div><div class="a-box-body">' + renderMemoFormHtml() + '</div></section>'
        );
      }

      return (
        headerHtml +
        offlineBanner +
        '<div class="m-seg-bar" role="tablist" aria-label="작업 영역 전환">' +
        '<button type="button" role="tab" class="m-seg-btn' + (state.aMobilePane === 'mentor' ? ' is-active' : '') + '" data-am-pane="mentor" aria-selected="' + (state.aMobilePane === 'mentor') + '">멘토</button>' +
        '<button type="button" role="tab" class="m-seg-btn' + (state.aMobilePane === 'terminal' ? ' is-active' : '') + '" data-am-pane="terminal" aria-selected="' + (state.aMobilePane === 'terminal') + '">터미널</button>' +
        '<button type="button" role="tab" class="m-seg-btn' + (state.aMobilePane === 'incident' ? ' is-active' : '') + '" data-am-pane="incident" aria-selected="' + (state.aMobilePane === 'incident') + '">인시던트</button>' +
        '</div>' +
        pane
      );
    }

    return (
      headerHtml +
      offlineBanner +
      '<div class="a-ws-grid">' +
      '<div class="a-col">' +
      '<section class="a-col-box" role="region" aria-label="인시던트 정보" data-landmark="인시던트 정보">' +
      '<div class="a-box-head"><h3 class="a-box-title">' + ICONS.alert + '<span>인시던트 (공개 정보)</span></h3></div>' +
      '<div class="a-box-body">' + renderIncidentDl() + '</div>' +
      '</section>' +
      '<section class="a-col-box is-grow" role="region" aria-label="타임라인" data-landmark="타임라인">' +
      '<div class="a-box-head"><h3 class="a-box-title">' + ICONS.timeline + '<span>타임라인</span></h3><span style="font-size:12px;color:var(--text-secondary);">클릭 시 원위치 강조</span></div>' +
      '<div class="a-box-body">' + renderTimelineHtml() + '</div>' +
      '</section>' +
      '</div>' +
      '<div class="a-col">' +
      '<section class="a-col-box is-grow" role="region" aria-label="멘토" data-landmark="멘토">' +
      '<div class="a-box-head"><h3 class="a-box-title">' + ICONS.mentor + '<span>멘토</span></h3><span style="font-size:12px;color:var(--text-secondary);">질문 최대 1개 · F6 영역 순환</span></div>' +
      '<div class="a-box-body" style="justify-content:space-between;">' +
      renderMentorLogHtml('ap') +
      renderMentorComposerHtml() +
      '</div>' +
      '</section>' +
      '<section class="a-col-box" role="region" aria-label="메모" data-landmark="메모">' +
      '<div class="a-box-head"><h3 class="a-box-title">메모</h3><span style="font-size:12px;color:var(--text-secondary);">자동 저장</span></div>' +
      '<div class="a-box-body">' + renderMemoFormHtml() + '</div>' +
      '</section>' +
      '</div>' +
      '<div class="a-col">' +
      renderTerminalHtml('ap') +
      '</div>' +
      '</div>'
    );
  }

  function renderAEval(isMobile) {
    if (state.screenState === 'unassessed') {
      return (
        '<div class="a-page-head"><h2 class="a-page-title">평가 결과 · EX-05 작업 큐 적체</h2>' + statusBadgeHtml('unassessed', '미평가') + '</div>' +
        '<section class="a-panel">' +
        '<p style="margin:0 0 8px;font-weight:700;">시도 1이 완료되었으나 아직 평가되지 않았습니다.</p>' +
        '<p style="margin:0 0 16px;font-size:14px;color:var(--text-secondary);">미평가 시도는 L0이 아니며, 독립 해결률 지표 분모에 포함되지 않습니다.</p>' +
        '<button type="button" class="btn btn-primary" data-set-state="default">평가 받기 (EX-01 예시 보기)</button>' +
        '</section>'
      );
    }

    var ev = DATA.evaluation;
    var tableHtml = (
      '<div class="data-table-wrap">' +
      '<table class="data-table">' +
      '<thead><tr>' +
      '<th scope="col">개념</th>' +
      '<th scope="col">레벨</th>' +
      '<th scope="col">근거 유형</th>' +
      '<th scope="col">근거</th>' +
      '<th scope="col">행동</th>' +
      '</tr></thead>' +
      '<tbody>' +
      ev.concepts.map(function (c) {
        return (
          '<tr data-concept-row="' + esc(c.id) + '">' +
          '<td><strong>' + esc(c.name) + '</strong></td>' +
          '<td>' + levelBadgeHtml(c.level) + '</td>' +
          '<td style="font-size:13px;">' + esc(c.evidenceType) + '</td>' +
          '<td style="font-size:13px;">' +
          (c.eventId
            ? '<button type="button" class="btn btn-sm btn-ghost" style="padding:2px 4px;white-space:normal;text-align:left;" data-eval-event="' + esc(c.eventId) + '" data-eval-concept="' + esc(c.id) + '" data-eval-attempt="' + esc(c.attemptId) + '">' + esc(c.evidenceLabel) + '</button>'
            : '<span style="color:var(--text-secondary);">' + esc(c.evidenceLabel) + '</span>') +
          '</td>' +
          '<td>' +
          (c.weak
            ? '<button type="button" class="btn btn-sm btn-primary" data-open-overlay="review-preview">복습 과제 열기</button>'
            : '<span style="color:var(--text-secondary);font-size:12px;">—</span>') +
          '</td>' +
          '</tr>'
        );
      }).join('') +
      '</tbody></table></div>'
    );

    var ladderHtml = (
      '<aside class="a-panel a-panel-compact" aria-label="레벨 사다리">' +
      '<h3 style="margin:0 0 12px;font-size:16px;">등급 사다리 (L0–L4)</h3>' +
      '<ol class="ladder-list">' +
      ev.ladder.map(function (l) {
        return (
          '<li class="ladder-item' + (l.locked ? ' locked-hatch' : '') + '">' +
          '<div class="ladder-item-head"><span>' + esc(l.level) + ' · ' + esc(l.label) + '</span>' + (l.locked ? ICONS.lock : '') + '</div>' +
          '<div style="color:var(--text-secondary);font-size:12px;">' + esc(l.locked ? l.reason : l.desc) + '</div>' +
          '</li>'
        );
      }).join('') +
      '</ol>' +
      '</aside>'
    );

    return (
      '<div class="a-page-head">' +
      '<div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
      routeTagHtml(ev.labId + ' · 시도 ' + ev.attempt, ev.kind, 'is-hint', ev.highestHint) +
      '<span class="badge badge-hint">' + esc(ev.independentOutcome) + '</span>' +
      '</div>' +
      '<h2 class="a-page-title">' + esc(ev.labName) + ' 평가 결과</h2>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm" data-open-overlay="impact-retry">새 시도로 재도전</button>' +
      '<button type="button" class="btn btn-sm btn-primary" data-open-overlay="review-preview">복습 과제 열기</button>' +
      '</div>' +
      '</div>' +
      '<div class="a-eval-grid" style="' + (isMobile ? 'grid-template-columns:1fr;' : '') + '">' +
      tableHtml +
      ladderHtml +
      '</div>'
    );
  }

  /* ========================================================================
     6. DIRECTION B — 야간 노선도 (Top Bar + Transit Strip / Tab Single Panel)
     ======================================================================== */
  function renderDirectionB(isMobile) {
    var navItems = [
      { id: 'home', label: '홈' },
      { id: 'labs', label: 'Lab 목록' },
      { id: 'workspace', label: '작업 공간' },
      { id: 'eval', label: '평가 결과' }
    ];

    var bodyHtml = '';
    if (state.screen === 'home') bodyHtml = renderBHome(isMobile);
    else if (state.screen === 'labs') bodyHtml = renderBLabs(isMobile);
    else if (state.screen === 'workspace') bodyHtml = renderBWorkspace(isMobile);
    else bodyHtml = renderBEval(isMobile);

    return (
      '<div class="proto-app theme-b b-shell">' +
      '<header class="b-topbar' + (isMobile ? ' is-mobile' : '') + '">' +
      '<div class="b-brand">' +
      '<svg class="icon" viewBox="0 0 20 20" fill="none" stroke="#76A7FF" stroke-width="2" aria-hidden="true"><circle cx="5" cy="10" r="2.5"/><path d="M7.5 10h5"/><circle cx="15" cy="10" r="2.5" stroke="#3CD07E"/></svg>' +
      '<span>DevOps Gym</span>' +
      '<span class="virtual-tag">가상 예시</span>' +
      '</div>' +
      '<nav class="b-nav" aria-label="상단 화면 탐색">' +
      navItems.map(function (n) {
        return '<button type="button" class="b-nav-btn' + (state.screen === n.id ? ' is-active' : '') + '" data-nav-screen="' + n.id + '">' + n.label + '</button>';
      }).join('') +
      '</nav>' +
      '</header>' +
      '<div class="b-transit-strip' + (isMobile ? ' is-mobile' : '') + '" aria-label="학습 8단계 노선도">' +
      '<div class="b-route-track">' +
      DATA.stagesB.map(function (st, idx) {
        var isDone = idx < DATA.currentStageIndex;
        var isCurr = idx === DATA.currentStageIndex;
        var isRev = idx === 7;
        var cls = 'b-station' + (isDone ? ' is-done' : '') + (isCurr ? ' is-current' : '') + (isRev ? ' is-review' : '');
        return (
          '<span class="' + cls + '"><span class="b-station-node" aria-hidden="true"></span><span>' + esc(st) + '</span></span>' +
          (idx < DATA.stagesB.length - 1 ? '<span class="b-connector' + (isDone ? ' is-done' : '') + '" aria-hidden="true"></span>' : '')
        );
      }).join('') +
      '</div>' +
      '</div>' +
      '<div class="b-main' + (isMobile ? ' is-mobile' : '') + '">' + bodyHtml + '</div>' +
      '</div>'
    );
  }

  function renderBHome(isMobile) {
    var metricText = state.screenState === 'empty'
      ? '평가된 시도가 아직 없습니다'
      : '독립 해결 ' + DATA.metrics.independent + ' / 평가된 시도 ' + DATA.metrics.assessedTotal + ' (미평가 ' + DATA.metrics.unassessedExcluded + '건 제외)';

    var topRow = '';
    if (state.screenState === 'empty') {
      topRow = (
        '<div class="b-board-row is-primary' + (isMobile ? ' is-mobile' : '') + '">' +
        '<div>' +
        '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">' + statusBadgeHtml('new', '신규 추천 출발') + '<span class="mono" style="font-size:13px;">EX-04</span></div>' +
        '<h2 style="margin:0 0 6px;font-size:24px;">DNS 응답 지연</h2>' +
        '<p style="margin:0;color:var(--text-secondary);font-size:14px;">아직 시작한 Lab이 없습니다. 추천 Lab으로 25분 노선을 시작해 보세요.</p>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" data-open-overlay="impact-start-new">EX-04 시작</button>' +
        '</div>'
      );
    } else if (state.screenState === 'unrestorable') {
      topRow = (
        '<div class="b-board-row is-primary' + (isMobile ? ' is-mobile' : '') + '">' +
        '<div>' +
        '<div style="margin-bottom:8px;"><span class="badge badge-danger">' + ICONS.alert + '<span>환경을 복원할 수 없습니다</span></span></div>' +
        '<h2 style="margin:0 0 6px;font-size:24px;">EX-01 · 시도 2 디스크 사용률 경고</h2>' +
        '<p style="margin:0;color:var(--text-secondary);font-size:14px;">답변·힌트·메모 기록은 보존되어 있습니다. 자동 초기화하지 않습니다.</p>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" data-open-overlay="unrestorable">상황 보기</button>' +
        '</div>'
      );
    } else {
      topRow = (
        '<div class="b-board-row is-primary' + (isMobile ? ' is-mobile' : '') + '">' +
        '<div style="flex:1;">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
        statusBadgeHtml('in-progress', '진행 중 · 반증 관측 역') +
        '<span class="mono" style="font-size:13px;color:var(--hint-text);">최고 힌트 ' + state.highestHint + '</span>' +
        saveStatusHtml() +
        '</div>' +
        '<h2 style="margin:0 0 8px;font-size:24px;">EX-01 · 시도 2 — 디스크 사용률 경고</h2>' +
        '<p style="margin:0;font-size:16px;">지금 질문: “세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?”</p>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;align-items:' + (isMobile ? 'stretch' : 'flex-end') + ';gap:10px;">' +
        '<span class="time-budget" aria-label="12분 40초 경과, 권장 25분">' + state.elapsed + '</span>' +
        '<button type="button" class="btn btn-primary" data-nav-screen="workspace" aria-label="EX-01 이어하기">EX-01 이어하기 ' + ICONS.arrowRight + '</button>' +
        '</div>' +
        '</div>'
      );
    }

    return (
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
      '<h2 style="margin:0;font-size:20px;">출발 안내판 · ' + DATA.todayLabel + '</h2>' +
      '<span style="font-size:13px;color:var(--text-secondary);">' + DATA.nextSchedule + '</span>' +
      '</div>' +
      '<section class="b-board-list" aria-label="시간순 고정 출발 열">' +
      topRow +
      '<div class="b-board-row' + (isMobile ? ' is-mobile' : '') + '">' +
      '<div><div style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">' + statusBadgeHtml('review', '복습 환승 · 2건') + '<span class="mono" style="font-size:12px;">EX-03 · EX-01 근거</span></div>' +
      '<strong>반증 관측 설계: 가설이 틀렸을 때 보일 관측 2가지 쓰기</strong></div>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="review-preview">복습 시작</button>' +
      '</div>' +
      '<div class="b-board-row' + (isMobile ? ' is-mobile' : '') + '">' +
      '<div><div style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">' + statusBadgeHtml('new', '신규 대기') + '<span class="mono" style="font-size:12px;">EX-04</span></div>' +
      '<strong>DNS 응답 지연</strong> <span style="color:var(--text-secondary);font-size:13px;">· 25분 권장</span></div>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="impact-start-new">시작 확인</button>' +
      '</div>' +
      '</section>' +
      '<div class="b-panel' + (isMobile ? ' is-mobile' : '') + '" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
      '<div><strong>독립 해결률 요약</strong> · <span class="mono">' + metricText + '</span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm" data-nav-screen="eval">최근 평가 보기</button>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="labs">전체 Lab 목록</button>' +
      '</div>' +
      '</div>'
    );
  }

  function renderBLabs(isMobile) {
    var labs = getFilteredLabs();
    var body = '';
    if (labs.length === 0) {
      body = '<div class="empty-box"><p style="margin:0;">‘복습 대기’ Lab이 없습니다.</p><button type="button" class="btn btn-sm btn-primary" data-reset-filter="true">필터 해제</button></div>';
    } else {
      body = (
        '<div class="b-board-list">' +
        labs.map(function (l) {
          var dots = '';
          for (var i = 0; i < 6; i++) {
            var dCls = 'b-mini-dot';
            if (l.status === 'unassessed' && i === 5) dCls += ' is-dashed';
            else if (l.status === 'review' && i === 5) dCls += ' is-review';
            else if (i <= l.reachedStage && l.status !== 'new') dCls += ' is-lit';
            dots += '<span class="' + dCls + '"></span>' + (i < 5 ? '<span class="b-mini-seg' + (i < l.reachedStage ? ' is-lit' : '') + '"></span>' : '');
          }
          return (
            '<div class="b-board-row' + (isMobile ? ' is-mobile' : '') + '">' +
            '<div style="flex:1;">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
            '<span class="mono" style="font-weight:700;">' + esc(l.id) + '</span>' +
            statusBadgeHtml(l.status, l.statusLabel) +
            '<span class="b-mini-route" aria-hidden="true">' + dots + '</span>' +
            '</div>' +
            '<div style="font-size:16px;font-weight:700;">' + esc(l.name) + '</div>' +
            '<div style="font-size:13px;color:var(--text-secondary);">' + esc(l.summary) + ' · ' + esc(l.date) + '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
            '<button type="button" class="btn btn-sm btn-primary" data-lab-action="' + esc(l.actionTarget) + '" aria-label="' + esc(l.id + ' ' + l.name + ', ' + l.statusLabel + ', ' + l.action) + '">' + esc(l.action) + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-nav-screen="eval">시도 이력</button>' +
            '</div>' +
            '</div>'
          );
        }).join('') +
        '</div>'
      );
    }

    return (
      '<h2 style="margin:0;font-size:20px;">Lab 노선 목록</h2>' +
      '<div class="filter-bar">' + renderFilterChipsHtml() + '</div>' +
      body
    );
  }

  function renderBWorkspace(isMobile) {
    var offlineBanner = state.screenState === 'offline'
      ? '<div class="notice-banner is-offline"><span>오프라인 · 기기에 보관 중(답 2개). 중간 평가와 시도 종료가 비활성화됩니다.</span><button type="button" class="btn btn-sm" data-set-state="default">다시 시도</button></div>'
      : '';

    var topRow = (
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<strong style="font-size:16px;">EX-01 · 시도 2 디스크 사용률 경고</strong>' +
      saveStatusHtml() +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<span class="time-budget" aria-label="12분 40초 경과, 권장 25분">' + state.elapsed + '</span>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="eval"' + (state.screenState === 'offline' ? ' disabled' : '') + '>중간 평가</button>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="impact-stop"' + (state.screenState === 'offline' ? ' disabled' : '') + '>중단</button>' +
      '</div>' +
      '</div>'
    );

    var tabs = [
      { id: 'mentor', label: '멘토', count: state.bUnread.mentor },
      { id: 'terminal', label: '터미널', count: state.bUnread.terminal },
      { id: 'incident', label: '인시던트', count: state.bUnread.incident },
      { id: 'timeline', label: '타임라인', count: state.bUnread.timeline }
    ];

    var tabBar = (
      '<div class="b-panel-tabs" role="tablist" aria-label="작업 공간 단일 패널 탭">' +
      tabs.map(function (t) {
        return (
          '<button type="button" role="tab" class="b-tab-btn' + (state.bWsTab === t.id ? ' is-active' : '') + '" data-b-tab="' + t.id + '" aria-selected="' + (state.bWsTab === t.id) + '">' +
          '<span>' + t.label + '</span>' +
          (t.count > 0 && state.bWsTab !== t.id ? '<span class="b-tab-count">' + t.count + '</span>' : '') +
          '</button>'
        );
      }).join('') +
      '</div>'
    );

    var activePane = '';
    if (state.bWsTab === 'mentor') {
      activePane = '<section role="region" aria-label="멘토" data-landmark="멘토">' + renderMentorLogHtml('b') + '<div style="margin-top:12px;">' + renderMentorComposerHtml() + '</div></section>';
    } else if (state.bWsTab === 'terminal') {
      activePane = (isMobile ? '<div class="notice-banner" style="margin-bottom:10px;font-size:12px;"><span><strong>지금 질문:</strong> 세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?</span></div>' : '') + renderTerminalHtml('b');
    } else if (state.bWsTab === 'incident') {
      activePane = '<section role="region" aria-label="인시던트 정보" data-landmark="인시던트 정보"><h3 style="margin:0 0 12px;font-size:16px;">인시던트 공개 정보</h3>' + renderIncidentDl() + '</section>';
    } else {
      activePane = '<section role="region" aria-label="타임라인" data-landmark="타임라인"><h3 style="margin:0 0 12px;font-size:16px;">시간순 타임라인 (클릭 시 이동)</h3>' + renderTimelineHtml() + '</section>';
    }

    var nextStationRail = (
      '<aside class="b-panel' + (isMobile ? ' is-mobile' : '') + '" aria-label="다음 역 요약 및 메모" data-landmark="메모" style="display:flex;flex-direction:column;gap:14px;">' +
      '<div>' +
      '<div style="font-size:12px;font-weight:700;color:#FFD166;margin-bottom:4px;">현재 역 · 반증 관측</div>' +
      '<p style="margin:0;font-size:14px;font-weight:600;">“세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?”</p>' +
      '</div>' +
      '<div style="border-top:1px solid var(--border-subtle);padding-top:12px;">' +
      '<div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:6px;">빠른 메모</div>' +
      renderMemoFormHtml() +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;border-top:1px solid var(--border-subtle);padding-top:12px;">' +
      '<button type="button" class="btn btn-sm" data-open-overlay="hint">' + ICONS.hint + '<span>힌트 요청</span></button>' +
      '<button type="button" class="btn btn-sm" data-b-tab="incident">인시던트 탭</button>' +
      '</div>' +
      '</aside>'
    );

    if (isMobile) {
      return topRow + offlineBanner + '<div class="b-panel is-mobile">' + tabBar + activePane + '</div>' + nextStationRail;
    }

    return (
      topRow +
      offlineBanner +
      '<div class="b-ws-layout-pc">' +
      '<div class="b-panel">' + tabBar + activePane + '</div>' +
      nextStationRail +
      '</div>'
    );
  }

  function renderBEval(isMobile) {
    if (state.screenState === 'unassessed') {
      return (
        '<div class="b-panel' + (isMobile ? ' is-mobile' : '') + '">' +
        '<div style="margin-bottom:10px;">' + statusBadgeHtml('unassessed', '미평가') + '</div>' +
        '<h2 style="margin:0 0 8px;font-size:20px;">EX-05 · 시도 1 평가 전</h2>' +
        '<p style="margin:0 0 16px;color:var(--text-secondary);">미평가는 L0이 아니며, 독립 해결률 지표 분모에 들어가지 않습니다.</p>' +
        '<button type="button" class="btn btn-primary" data-set-state="default">평가 받기</button>' +
        '</div>'
      );
    }

    var ev = DATA.evaluation;
    return (
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
      '<div>' +
      '<h2 style="margin:0 0 4px;font-size:20px;">' + esc(ev.labId + ' · 시도 ' + ev.attempt + ' ' + ev.labName) + ' 평가 노선</h2>' +
      '<div style="font-size:13px;color:var(--hint-text);">' + esc(ev.independentOutcome) + ' · ' + esc(ev.evaluatedAt) + '</div>' +
      '</div>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="impact-retry">새 시도로 재도전</button>' +
      '</div>' +
      '<section class="b-eval-route' + (isMobile ? ' is-mobile' : '') + '" aria-label="개념 역 노선">' +
      ev.concepts.map(function (c) {
        var cls = 'b-concept-stop' + (c.weak ? ' is-weak' : '') + (c.level === '미평가' ? ' is-unassessed' : '');
        return (
          '<div class="' + cls + '" data-concept-row="' + esc(c.id) + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">' +
          levelBadgeHtml(c.level) +
          '</div>' +
          '<strong style="font-size:14px;">' + esc(c.name) + '</strong>' +
          '<span style="font-size:12px;color:var(--text-secondary);">' + esc(c.evidenceType) + '</span>' +
          '<div class="b-concept-actions">' +
          (c.eventId
            ? '<button type="button" class="btn btn-sm btn-ghost" style="padding:2px 0;justify-content:flex-start;" data-eval-event="' + esc(c.eventId) + '" data-eval-concept="' + esc(c.id) + '" data-eval-attempt="' + esc(c.attemptId) + '" aria-label="' + esc(c.name + ' 시도 1 근거 이동') + '">근거 이동</button>'
            : '<span style="font-size:12px;color:var(--text-secondary);">이 개념의 근거가 기록되지 않았습니다</span>') +
          (c.weak
            ? '<button type="button" class="btn btn-sm" style="border-color:#3CD07E;color:#3CD07E;" data-open-overlay="review-preview">복습 환승</button>'
            : '') +
          '</div>' +
          '</div>'
        );
      }).join('') +
      '</section>' +
      '<div class="b-panel' + (isMobile ? ' is-mobile' : '') + ' locked-hatch" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
      '<div><strong>' + ICONS.lock + ' L3 잠김 · 실제 환경 검증 근거 없음 (모의 환경 성공만 있음)</strong><div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">L4 잠김 · 지연 변형 확인 전</div></div>' +
      '<button type="button" class="btn btn-sm btn-primary" data-open-overlay="review-preview">복습 과제 열기</button>' +
      '</div>'
    );
  }

  /* ========================================================================
     7. DIRECTION C — 세로 악보 (Thin Bar + Ctrl+K / Symmetric Vertical Staff)
     ======================================================================== */
  function renderDirectionC(isMobile) {
    var screenLabels = { home: '홈', labs: 'Lab 목록', workspace: '작업 공간', eval: '평가 결과' };
    var bodyHtml = '';
    if (state.screen === 'home') bodyHtml = renderCHome(isMobile);
    else if (state.screen === 'labs') bodyHtml = renderCLabs(isMobile);
    else if (state.screen === 'workspace') bodyHtml = renderCWorkspace(isMobile);
    else bodyHtml = renderCEval(isMobile);

    return (
      '<div class="proto-app theme-c c-shell">' +
      '<header class="c-topbar' + (isMobile ? ' is-mobile' : '') + '">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<strong style="font-size:14px;letter-spacing:0.02em;">DEVOPS GYM</strong>' +
      '<span style="color:var(--text-secondary);">/ ' + screenLabels[state.screen] + '</span>' +
      '<span class="virtual-tag">가상 예시</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
      (!isMobile
        ? '<nav aria-label="빠른 화면 전환" style="display:flex;gap:4px;">' +
          ['home', 'labs', 'workspace', 'eval'].map(function (s) {
            return '<button type="button" class="btn btn-sm' + (state.screen === s ? ' btn-primary' : '') + '" data-nav-screen="' + s + '">' + screenLabels[s] + '</button>';
          }).join('') +
          '</nav>'
        : '') +
      '<button type="button" class="c-cmd-trigger" data-open-overlay="cmd-palette">' +
      ICONS.search + '<span>' + (isMobile ? '이동·검색' : '명령 팔레트') + '</span>' +
      (!isMobile ? '<span class="c-kbd">Ctrl+K</span>' : '') +
      '</button>' +
      '</div>' +
      '</header>' +
      '<div class="c-main' + (isMobile ? ' is-mobile' : '') + '">' + bodyHtml + '</div>' +
      '</div>'
    );
  }

  function renderCHome(isMobile) {
    var metricText = state.screenState === 'empty'
      ? '평가된 시도가 아직 없습니다'
      : '독립 해결 ' + DATA.metrics.independent + ' / 평가된 시도 ' + DATA.metrics.assessedTotal + ' (미평가 ' + DATA.metrics.unassessedExcluded + '건 제외)';

    var miniStaff = (
      '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + '" aria-label="진행 중 시도 축소 보표">' +
      '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;padding-bottom:8px;border-bottom:1px solid #111111;margin-bottom:8px;">' +
      '<span>EX-01 · 시도 2 축소 보표</span><span class="mono">07:51–08:04</span>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">' +
      '<div style="display:flex;justify-content:space-between;background:#EFEFEF;padding:4px 6px;border:1px solid #111111;"><span><span class="c-swatch c-swatch-solid"></span> 지금 · 반증 질문</span><span class="mono">08:04</span></div>' +
      '<div style="display:flex;justify-content:space-between;padding:4px 6px;border:1px solid #BDBDBD;"><span><span class="c-swatch c-swatch-hatch"></span> 힌트 H2 · 관측 대상</span><span class="mono">08:01</span></div>' +
      '<div style="display:flex;justify-content:space-between;padding:4px 6px;border:1px solid #BDBDBD;"><span><span class="c-swatch c-swatch-solid"></span> 명령 du -sh /var/log/*</span><span class="mono">08:00</span></div>' +
      '<div style="display:flex;justify-content:space-between;padding:4px 6px;border:1px solid #BDBDBD;"><span><span class="c-swatch c-swatch-solid"></span> 가설 수립</span><span class="mono">07:53</span></div>' +
      '</div>' +
      '</div>'
    );

    var nowBand = '';
    if (state.screenState === 'empty') {
      nowBand = (
        '<section class="c-now-band">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>추천 시작 · EX-04</strong><span class="mono">00:00 / 25:00</span></div>' +
        '<h2 style="margin:0;font-size:24px;">DNS 응답 지연</h2>' +
        '<p style="margin:0;">아직 시작한 Lab이 없습니다. 추천 Lab으로 첫 보표를 시작해 보세요.</p>' +
        '<div><button type="button" class="btn btn-primary" data-open-overlay="impact-start-new">EX-04 시작</button></div>' +
        '</section>'
      );
    } else if (state.screenState === 'unrestorable') {
      nowBand = (
        '<section class="c-now-band">' +
        '<div class="notice-banner is-danger"><strong>환경을 복원할 수 없습니다</strong> · EX-01 시도 2 기록은 보존되어 있습니다.</div>' +
        '<h2 style="margin:0;font-size:20px;">EX-01 · 시도 2 디스크 사용률 경고</h2>' +
        '<div><button type="button" class="btn btn-primary" data-open-overlay="unrestorable">상황 보기</button></div>' +
        '</section>'
      );
    } else {
      nowBand = (
        '<section class="c-now-band">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<span><span class="c-swatch c-swatch-solid"></span> <strong>지금 · EX-01 시도 2 (반증 관측)</strong></span>' +
        '<span class="time-budget" aria-label="12분 40초 경과, 권장 25분">' + state.elapsed + '</span>' +
        '</div>' +
        '<h2 style="margin:0;font-size:24px;">디스크 사용률 경고</h2>' +
        '<p style="margin:0;font-size:16px;font-weight:600;">“세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?”</p>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-primary" data-nav-screen="workspace" aria-label="EX-01 이어하기">EX-01 이어하기</button>' +
        saveStatusHtml() +
        '</div>' +
        '<span class="mono" style="font-size:12px;">최고 힌트 ' + state.highestHint + '</span>' +
        '</div>' +
        '</section>'
      );
    }

    return (
      '<div class="' + (isMobile ? '' : 'c-home-grid-pc') + '" style="display:grid;gap:16px;">' +
      miniStaff +
      nowBand +
      '</div>' +
      '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + '" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
      '<div><strong>범례:</strong> <span class="c-swatch c-swatch-solid"></span> 독립(H0) · <span class="c-swatch c-swatch-hatch"></span> 힌트 · <span class="c-swatch c-swatch-dot"></span> 미평가 · <span class="c-swatch c-swatch-double"></span> 복습 대기</div>' +
      '<div class="mono"><strong>' + metricText + '</strong></div>' +
      '</div>' +
      '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + '" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<span>' + DATA.nextSchedule + ' · 복습 대기 2건</span>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm" data-open-overlay="review-preview">복습 과제</button>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="eval">최근 평가</button>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="labs">Lab 목록</button>' +
      '</div>' +
      '</div>'
    );
  }

  function renderCLabs(isMobile) {
    var labs = getFilteredLabs();
    var content = '';
    if (labs.length === 0) {
      content = '<div class="empty-box"><p style="margin:0;">‘복습 대기’ Lab이 없습니다.</p><button type="button" class="btn btn-sm btn-primary" data-reset-filter="true">필터 해제</button></div>';
    } else {
      content = (
        '<div class="lab-grid' + (isMobile ? ' is-mobile' : '') + '">' +
        labs.map(function (l) {
          var swatches = l.scorePattern.map(function (p) {
            if (p === 'solid') return '<span class="c-swatch c-swatch-solid" title="독립"></span>';
            if (p === 'hatch') return '<span class="c-swatch c-swatch-hatch" title="힌트"></span>';
            if (p === 'double') return '<span class="c-swatch c-swatch-double" title="복습"></span>';
            if (p === 'dot') return '<span class="c-swatch c-swatch-dot" title="미평가"></span>';
            return '<span class="c-swatch" style="border-color:#BDBDBD;" title="미진행"></span>';
          }).join(' ');
          return (
            '<article class="lab-cell" style="border-color:#111111;">' +
            '<div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">' +
            '<span class="mono" style="font-weight:700;">' + esc(l.id) + '</span>' +
            statusBadgeHtml(l.status, l.statusLabel) +
            '</div>' +
            '<h3 style="margin:0 0 6px;font-size:16px;">' + esc(l.name) + '</h3>' +
            '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">' + swatches + '</div>' +
            '<p style="margin:0;font-size:12px;color:var(--text-secondary);">' + esc(l.summary) + '</p>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid #BDBDBD;">' +
            '<button type="button" class="btn btn-sm btn-primary" data-lab-action="' + esc(l.actionTarget) + '" aria-label="' + esc(l.id + ' ' + l.name + ', ' + l.statusLabel + ', ' + l.action) + '">' + esc(l.action) + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-nav-screen="eval">이력</button>' +
            '</div>' +
            '</article>'
          );
        }).join('') +
        '</div>'
      );
    }

    return (
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<h2 style="margin:0;font-size:20px;">Lab 보표 목록</h2>' +
      '<span style="font-size:12px;color:var(--text-secondary);">셀 단위 재배치 · 단색 패턴 표시</span>' +
      '</div>' +
      '<div class="filter-bar">' + renderFilterChipsHtml() + '</div>' +
      content
    );
  }

  function renderCWorkspace(isMobile) {
    var offlineBanner = state.screenState === 'offline'
      ? '<div class="notice-banner is-offline"><span>오프라인 · 기기에 보관 중(답 2개). 중간 평가·종료 비활성.</span><button type="button" class="btn btn-sm" data-set-state="default">다시 시도</button></div>'
      : '';

    var beats = state.timeline.slice();
    if (state.cFlowDir === 'up') beats.reverse();

    var selectedBeat = state.timeline.find(function (b) { return b.id === state.cSelectedBeatId; }) || state.timeline[state.timeline.length - 1];

    var headBar = (
      '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + '" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<strong>EX-01 · 시도 2</strong>' +
      '<span class="badge badge-in-progress">반증 관측</span>' +
      saveStatusHtml() +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
      '<span class="time-budget" aria-label="12분 40초 경과, 권장 25분">' + state.elapsed + '</span>' +
      '<button type="button" class="btn btn-sm" data-toggle-cflow="true">시간축: ' + (state.cFlowDir === 'up' ? '위로(원안)' : '아래로(비교)') + '</button>' +
      '<button type="button" class="btn btn-sm" data-open-overlay="incident-sheet">인시던트</button>' +
      '<button type="button" class="btn btn-sm" data-nav-screen="eval"' + (state.screenState === 'offline' ? ' disabled' : '') + '>중간 평가</button>' +
      '</div>' +
      '</div>'
    );

    var nowInputs = (
      '<div class="c-staff-now-input' + (isMobile ? ' is-mobile' : '') + '">' +
      '<form data-action="mentor-submit" style="display:flex;flex-direction:column;gap:6px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">' +
      '<strong>지금 · 멘토 질문 응답</strong>' +
      '<button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:12px;" data-open-overlay="hint">힌트 요청</button>' +
      '</div>' +
      '<div style="font-size:12px;color:var(--text-secondary);">“세운 가설이 틀렸다면 어떤 관측 결과가 나와야 할까요?”</div>' +
      '<div style="display:flex;gap:6px;">' +
      '<input type="text" class="memo-input" aria-label="멘토 답 입력" placeholder="반증 관측 답변 입력" value="' + esc(getDraft('mentorDraft')) + '" data-bind="mentorDraft">' +
      '<button type="submit" class="btn btn-sm btn-primary">제출</button>' +
      '</div>' +
      '</form>' +
      '<form data-action="term-submit" style="display:flex;flex-direction:column;gap:6px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">' +
      '<strong class="mono">가상 터미널 · EX-01</strong>' +
      '<span>Esc 후 Tab 이동</span>' +
      '</div>' +
      '<div style="font-size:12px;color:var(--text-secondary);">상태 변경 명령 실행 전 영향 확인 대화상자 표시</div>' +
      '<div style="display:flex;gap:6px;">' +
      '<input type="text" class="term-input" style="color:#111111;" aria-label="가상 터미널 명령 입력" placeholder="ex01-web-1$ ls /var/log" value="' + esc(getDraft('terminalDraft')) + '" data-bind="terminalDraft">' +
      '<button type="submit" class="btn btn-sm">실행</button>' +
      '</div>' +
      '</form>' +
      '</div>'
    );

    var inspectorDetail = '';
    if (selectedBeat) {
      var detailContent = '';
      if (selectedBeat.lane === 'terminal') {
        var blk = state.terminalBlocks.find(function (t) { return t.id === selectedBeat.targetId; });
        detailContent = blk
          ? '<div class="terminal-panel" style="border-radius:0;"><div class="terminal-head"><span class="terminal-badge">가상 터미널 · EX-01</span><span>' + esc(blk.status) + '</span></div>' +
            '<div class="terminal-blocks"><div class="term-cmd-line">ex01-web-1$ ' + esc(blk.cmd) + '</div>' +
            (blk.statusKind === 'unsupported'
              ? '<div class="term-unsupported-msg"><span>[미지원] <code>' + esc(blk.unsupportedCmd) + '</code> 미지원</span><button type="button" class="btn btn-sm" data-open-overlay="supported-cmds">지원 명령 보기</button></div>'
              : '<pre class="term-output">' + esc(blk.output) + '</pre>') +
            '</div></div>'
          : '<p>' + esc(selectedBeat.text) + '</p>';
      } else {
        var msg = state.mentorMessages.find(function (m) { return m.id === selectedBeat.targetId; });
        detailContent = '<div class="mentor-msg' + (selectedBeat.kind === 'hint' ? ' is-hint-card' : '') + '"><div class="mentor-msg-head"><strong>' + esc(msg ? msg.speaker : selectedBeat.label) + '</strong><span class="mono">' + esc(selectedBeat.time) + '</span></div><p class="mentor-text">' + esc(msg ? msg.text : selectedBeat.text) + '</p></div>';
      }
      inspectorDetail = (
        '<aside class="c-frame' + (isMobile ? ' is-mobile' : '') + '" aria-label="선택된 보표 상세" data-landmark="선택 상세">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid #111111;margin-bottom:12px;">' +
        '<strong>선택 블록 상세 · ' + esc(selectedBeat.time) + '</strong>' +
        '<span class="mono" style="font-size:12px;">' + esc(selectedBeat.lane === 'terminal' ? '오른쪽 레인(터미널)' : '왼쪽 레인(멘토)') + '</span>' +
        '</div>' +
        detailContent +
        '<div style="margin-top:16px;padding-top:12px;border-top:1px solid #BDBDBD;">' +
        '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">메모 추가</div>' +
        renderMemoFormHtml() +
        '</div>' +
        '<div style="margin-top:16px;padding-top:12px;border-top:1px solid #BDBDBD;">' +
        '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">인시던트 시작점 (07:51)</div>' +
        renderIncidentDl() +
        '</div>' +
        '</aside>'
      );
    }

    if (isMobile) {
      var mobileRows = beats.map(function (b) {
        var isTerm = b.lane === 'terminal';
        var btnCls = 'c-beat-btn' + (isTerm ? ' is-term' : '') + (b.kind === 'hint' ? ' is-hint' : '') + (b.id === state.cSelectedBeatId ? ' is-selected' : '');
        return (
          '<div class="c-mobile-staff-row">' +
          '<div class="c-mobile-spine">' + esc(b.time) + '</div>' +
          '<div class="c-mobile-lane-cell">' +
          '<button type="button" class="' + btnCls + '" data-c-beat="' + esc(b.id) + '">' +
          '<span style="font-size:12px;font-weight:700;">' + (isTerm ? '[터미널] ' : '[멘토] ') + esc(b.label) + '</span>' +
          '<span>' + esc(b.text) + '</span>' +
          '</button>' +
          '</div>' +
          '</div>'
        );
      }).join('');

      return (
        headBar +
        offlineBanner +
        '<div class="c-staff-wrap">' +
        nowInputs +
        '<div style="padding:6px 8px;border-bottom:1px solid #111111;background:#F5F5F5;font-size:12px;font-weight:700;">좌측 시간축 · 멘토/터미널 분리 레인 (탭하여 상세 보기)</div>' +
        mobileRows +
        '</div>' +
        inspectorDetail
      );
    }

    var pcRows = beats.map(function (b) {
      var isTerm = b.lane === 'terminal';
      var isUnsup = b.id === 'tl-cmd-unsup';
      var btnHtml = (
        '<button type="button" class="c-beat-btn' +
        (isTerm ? ' is-term' : '') +
        (b.kind === 'hint' ? ' is-hint' : '') +
        (isUnsup ? ' is-unsupported' : '') +
        (b.id === state.cSelectedBeatId ? ' is-selected' : '') +
        '" data-c-beat="' + esc(b.id) + '">' +
        '<span style="font-size:12px;font-weight:700;">' + esc(b.label) + '</span>' +
        '<span>' + esc(b.text) + '</span>' +
        '</button>'
      );
      return (
        '<div class="c-staff-row">' +
        '<div class="c-staff-cell">' + (!isTerm ? btnHtml : '') + '</div>' +
        '<div class="c-staff-spine"><span>' + esc(b.time) + '</span></div>' +
        '<div class="c-staff-cell c-staff-cell-term">' + (isTerm ? btnHtml : '') + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      headBar +
      offlineBanner +
      '<div class="c-ws-grid-pc">' +
      '<section class="c-staff-wrap" role="region" aria-label="대칭 세로 보표" data-landmark="대칭 보표">' +
      '<div class="c-staff-head"><div>왼쪽 열 · 멘토 (질문·힌트·메모)</div><div>시간축</div><div>오른쪽 열 · 가상 터미널</div></div>' +
      (state.cFlowDir === 'up' ? nowInputs + pcRows : pcRows + nowInputs) +
      '<div style="padding:8px 12px;background:#F5F5F5;border-top:1px solid #111111;font-size:12px;display:flex;justify-content:space-between;">' +
      '<span>시작점 07:51 · [가상] ex01-web-1 디스크 사용률 92% 경보</span>' +
      '<button type="button" class="btn btn-sm btn-ghost" style="padding:0;" data-open-overlay="incident-sheet">전체 인시던트</button>' +
      '</div>' +
      '</section>' +
      inspectorDetail +
      '</div>'
    );
  }

  function renderCEval(isMobile) {
    if (state.screenState === 'unassessed') {
      return (
        '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + '">' +
        '<div style="margin-bottom:8px;">' + statusBadgeHtml('unassessed', '미평가') + '</div>' +
        '<h2 style="margin:0 0 8px;font-size:20px;">EX-05 · 시도 1 미평가</h2>' +
        '<p style="margin:0 0 14px;">점선 블록(미평가)은 L0과 다르며, 독립 해결률 분모에서 제외됩니다.</p>' +
        '<button type="button" class="btn btn-primary" data-set-state="default">평가 받기</button>' +
        '</div>'
      );
    }

    var ev = DATA.evaluation;
    return (
      '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + '" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<div>' +
      '<h2 style="margin:0 0 4px;font-size:20px;">EX-01 · 시도 1 평가 악보</h2>' +
      '<div style="font-size:13px;">' + esc(ev.independentOutcome) + ' · 범례: <span class="c-swatch c-swatch-solid"></span> 독립 <span class="c-swatch c-swatch-hatch"></span> 힌트 <span class="c-swatch c-swatch-dot"></span> 미평가</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm" data-open-overlay="impact-retry">재도전</button>' +
      '<button type="button" class="btn btn-sm btn-primary" data-open-overlay="review-preview">복습 과제 열기</button>' +
      '</div>' +
      '</div>' +
      '<div class="data-table-wrap" style="border-color:#111111;">' +
      '<table class="data-table">' +
      '<thead><tr><th scope="col">개념</th><th scope="col">레벨</th><th scope="col">패턴 · 근거 유형</th><th scope="col">보표 근거</th><th scope="col">행동</th></tr></thead>' +
      '<tbody>' +
      ev.concepts.map(function (c) {
        var sw = c.level === '미평가' ? 'c-swatch-dot' : (c.hint && c.hint !== 'H0' ? 'c-swatch-hatch' : 'c-swatch-solid');
        return (
          '<tr data-concept-row="' + esc(c.id) + '">' +
          '<td><strong>' + esc(c.name) + '</strong></td>' +
          '<td>' + levelBadgeHtml(c.level) + '</td>' +
          '<td><span class="c-swatch ' + sw + '"></span> ' + esc(c.evidenceType) + '</td>' +
          '<td>' +
          (c.eventId
            ? '<button type="button" class="btn btn-sm btn-ghost" style="padding:2px 0;white-space:normal;text-align:left;" data-eval-event="' + esc(c.eventId) + '" data-eval-concept="' + esc(c.id) + '" data-eval-attempt="' + esc(c.attemptId) + '">' + esc(c.evidenceLabel) + '</button>'
            : '<span>' + esc(c.evidenceLabel) + '</span>') +
          '</td>' +
          '<td>' + (c.weak ? '<button type="button" class="btn btn-sm btn-primary" data-open-overlay="review-preview">복습 과제 열기</button>' : '—') + '</td>' +
          '</tr>'
        );
      }).join('') +
      '</tbody></table></div>' +
      '<div class="c-frame' + (isMobile ? ' is-mobile' : '') + ' locked-hatch">' +
      '<strong>' + ICONS.lock + ' L3 잠김 · 실제 환경 검증 근거 없음 (모의 환경 성공만 있음)</strong> · L4 잠김 · 지연 변형 확인 전' +
      '</div>'
    );
  }

  /* ========================================================================
     8. Overlays (Hint Sheet, Impact AlertDialog, Supported Cmds, Palette)
     ======================================================================== */
  var selectedHintLevel = 'H2';

  function openOverlay(type, extra) {
    state.lastFocusedBeforeOverlay = document.activeElement;
    state.overlay = { type: type, extra: extra || {} };
    renderOverlay();
  }

  function closeOverlay() {
    var prevOverlay = state.overlay;
    state.overlay = null;
    var root = document.getElementById('overlay-root');
    root.hidden = true;
    root.innerHTML = '';

    var returnBtn = state.lastFocusedBeforeOverlay;
    if (returnBtn && document.body.contains(returnBtn) && typeof returnBtn.focus === 'function') {
      if (typeof returnBtn.scrollIntoView === 'function') {
        returnBtn.scrollIntoView({ behavior: 'auto', block: 'nearest' });
      }
      returnBtn.focus();
    } else if (state.lastReturnConceptId) {
      var frameRoot = state.lastReturnFrameId ? document.getElementById(state.lastReturnFrameId) : document;
      var fallback = (frameRoot || document).querySelector('[data-eval-concept="' + state.lastReturnConceptId + '"]');
      if (fallback) {
        if (typeof fallback.scrollIntoView === 'function') {
          fallback.scrollIntoView({ behavior: 'auto', block: 'nearest' });
        }
        fallback.focus();
      }
    }

    if (prevOverlay && prevOverlay.type === 'evidence-readonly' && prevOverlay.extra && prevOverlay.extra.conceptId) {
      var scope = state.lastReturnFrameId ? document.getElementById(state.lastReturnFrameId) : document;
      var row = (scope || document).querySelector('[data-concept-row="' + prevOverlay.extra.conceptId + '"]');
      if (row) {
        row.classList.add('eval-concept-highlight');
        setTimeout(function () {
          row.classList.remove('eval-concept-highlight');
        }, 1600);
      }
    }
    state.lastReturnConceptId = null;
    state.lastReturnFrameId = null;
  }

  function renderOverlay() {
    var root = document.getElementById('overlay-root');
    if (!state.overlay) {
      root.hidden = true;
      root.innerHTML = '';
      return;
    }

    var themeClass = 'theme-' + state.dir;
    var t = state.overlay.type;
    var html = '';

    if (t === 'hint') {
      html = (
        '<div class="dialog-box ' + themeClass + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><div>' +
        '<h2 id="dlg-title" class="dialog-title">힌트 선택 시트</h2>' +
        '<p class="dialog-sub">지금 단계: 반증 관측 · 이 시도의 최고 힌트: ' + esc(state.highestHint) + '</p>' +
        '</div></div>' +
        '<div class="hint-option-list" role="radiogroup" aria-label="힌트 단계 선택">' +
        DATA.hintLevels.map(function (h) {
          var sel = selectedHintLevel === h.level;
          return (
            '<label class="hint-option' + (sel ? ' is-selected' : '') + '">' +
            '<input type="radio" name="hint-level" value="' + h.level + '"' + (sel ? ' checked' : '') + ' data-pick-hint="' + h.level + '">' +
            '<div><strong>' + h.level + ' · ' + h.name + '</strong>' +
            '<div>받을 수 있는 것: ' + esc(h.canGet) + '</div>' +
            '<div style="color:var(--text-secondary);">받을 수 없는 것: ' + esc(h.cannotGet) + '</div></div>' +
            '</label>'
          );
        }).join('') +
        '</div>' +
        '<div class="impact-grid">' +
        '<div class="impact-row"><strong>기록될 것</strong>단계(' + esc(selectedHintLevel) + ') · 시각 · 당시 진행 단계(반증 관측)</div>' +
        '<div class="impact-row"><strong>영향</strong>이 시도는 독립 해결(H0) 집계에서 빠집니다. 이 힌트를 받은 개념(관측 대상 선택)은 이 근거로 L1 이하로 평가됩니다. 다른 개념의 평가는 바뀌지 않습니다.</div>' +
        '<div class="impact-row"><strong>되돌리는 방법</strong>받은 힌트는 취소할 수 없습니다. 재도전하면 새 시도에서 H0으로 다시 할 수 있습니다.</div>' +
        '</div>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn" data-close-overlay="true" data-initial-focus="true">취소</button>' +
        '<button type="button" class="btn btn-primary" data-confirm-hint="true">' + esc(selectedHintLevel) + ' 힌트 받기</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'impact' || t === 'impact-stop' || t === 'impact-retry' || t === 'impact-start-new') {
      var cfg = {
        impact: {
          title: '상태를 바꾸는 명령 실행 확인',
          sub: '명령: ' + (state.overlay.extra.cmd || 'systemctl restart app') + ' (일반 명령 종류 기준 확인 · 시나리오 정답과 무관)',
          changes: '가상 환경 상태가 변경됩니다. 블록에 "환경 상태 변경됨" 표시가 남습니다.',
          preserves: '명령 전 터미널 출력, 멘토 대화, 타임라인 기록은 모두 보존됩니다.',
          undo: '이 시도 안에서는 되돌릴 수 없습니다. 재도전하면 새 가상 환경으로 시작할 수 있습니다.',
          cta: '상태 변경 명령 실행',
          danger: true,
          confirmAction: 'confirm-state-cmd'
        },
        'impact-stop': {
          title: 'EX-01 시도 2 중단 확인',
          sub: '진행 중인 시도를 중단 상태로 전환합니다.',
          changes: '시도 상태가 "중단"으로 바뀌며, 평가되면 독립 해결률 분모에 포함됩니다.',
          preserves: '지금까지 남긴 답변·명령·힌트·메모 기록은 읽기 전용으로 전부 보존됩니다.',
          undo: '중단된 시도는 되돌릴 수 없습니다. 새 시도로 재도전할 수 있습니다.',
          cta: '시도 중단',
          danger: true,
          confirmAction: 'confirm-generic'
        },
        'impact-retry': {
          title: '새 시도로 재도전 시작',
          sub: '같은 시나리오 ID로 새 시도 번호를 만듭니다.',
          changes: '새 시도가 생성되며 H0 상태에서 처음부터 진행합니다.',
          preserves: '이전 시도의 답변·힌트·평가는 읽기 전용 이력으로 전부 보존됩니다.',
          undo: '새 시도를 중단할 수 있으며 이전 시도는 그대로 남습니다.',
          cta: '새 시도 시작',
          danger: false,
          confirmAction: 'confirm-go-workspace'
        },
        'impact-start-new': {
          title: 'EX-04 새 시도 시작 확인',
          sub: 'DNS 응답 지연 · 25분 권장 (확인 전에는 시도가 생성되지 않습니다)',
          changes: 'EX-04 시도 1이 새로 생성되고 경과 시간이 시작됩니다.',
          preserves: '진행 중인 EX-01 시도 2와 기존 이력은 그대로 유지됩니다.',
          undo: '언제든 중단하거나 홈으로 돌아갈 수 있습니다.',
          cta: 'EX-04 시작',
          danger: false,
          confirmAction: 'confirm-go-workspace'
        }
      }[t];

      html = (
        '<div class="dialog-box ' + themeClass + '" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><div>' +
        '<h2 id="dlg-title" class="dialog-title">' + esc(cfg.title) + '</h2>' +
        '<p class="dialog-sub">' + esc(cfg.sub) + '</p>' +
        '</div></div>' +
        '<div class="impact-grid">' +
        '<div class="impact-row"><strong>바뀌는 것</strong>' + esc(cfg.changes) + '</div>' +
        '<div class="impact-row"><strong>보존되는 것</strong>' + esc(cfg.preserves) + '</div>' +
        '<div class="impact-row"><strong>되돌리는 방법</strong>' + esc(cfg.undo) + '</div>' +
        '</div>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn" data-close-overlay="true" data-initial-focus="true">취소</button>' +
        '<button type="button" class="btn ' + (cfg.danger ? 'btn-danger' : 'btn-primary') + '" data-overlay-confirm="' + cfg.confirmAction + '">' + esc(cfg.cta) + '</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'supported-cmds') {
      html = (
        '<div class="dialog-box ' + themeClass + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><div>' +
        '<h2 id="dlg-title" class="dialog-title">가상 터미널 지원 명령 목록</h2>' +
        '<p class="dialog-sub">정답 순서 노출을 막기 위해 명령 이름만 표시합니다.</p>' +
        '</div></div>' +
        '<div class="supported-cmd-grid">' +
        DATA.supportedCommands.map(function (c) {
          return '<span class="supported-cmd-pill">' + esc(c) + '</span>';
        }).join('') +
        '</div>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn btn-primary" data-close-overlay="true" data-initial-focus="true">닫기</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'unrestorable') {
      html = (
        '<div class="dialog-box ' + themeClass + '" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><div>' +
        '<h2 id="dlg-title" class="dialog-title">EX-01 시도 2 환경을 복원할 수 없습니다</h2>' +
        '<p class="dialog-sub">답변·힌트·메모 기록은 보존되어 있습니다. 조용히 초기화하지 않습니다.</p>' +
        '</div></div>' +
        '<div class="impact-grid">' +
        '<div class="impact-row"><strong>바뀌는 것</strong>새 시도로 시작하면 EX-01 시도 3이 새로 생성됩니다.</div>' +
        '<div class="impact-row"><strong>보존되는 것</strong>복원 불가 시도(시도 2)의 대화·힌트·메모 기록은 읽기 전용으로 남습니다.</div>' +
        '<div class="impact-row"><strong>되돌리는 방법</strong>기록만 보기를 고르면 새 시도를 만들지 않고 이전 기록만 확인합니다.</div>' +
        '</div>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn" data-close-overlay="true" data-initial-focus="true">닫기</button>' +
        '<button type="button" class="btn" data-overlay-confirm="confirm-go-eval">기록만 보기</button>' +
        '<button type="button" class="btn btn-primary" data-overlay-confirm="confirm-go-workspace">새 시도로 시작</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'review-preview') {
      var rt = DATA.evaluation.reviewTask;
      html = (
        '<div class="dialog-box ' + themeClass + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><div>' +
        '<h2 id="dlg-title" class="dialog-title">복습 과제 (1단계 이동)</h2>' +
        '<p class="dialog-sub">원본 근거: ' + esc(rt.origin) + ' · 생성일 ' + esc(rt.createdAt) + '</p>' +
        '</div></div>' +
        '<div class="impact-grid">' +
        '<div class="impact-row"><strong>과제 내용</strong>' + esc(rt.title) + '</div>' +
        '<div class="impact-row"><strong>상태 · 추천</strong>' + esc(rt.status) + ' · ' + esc(rt.note) + '</div>' +
        '</div>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn" data-close-overlay="true" data-initial-focus="true">닫기</button>' +
        '<button type="button" class="btn" data-open-overlay="impact-retry">원본 Lab 재도전</button>' +
        '<button type="button" class="btn btn-primary" data-overlay-confirm="confirm-go-workspace">복습 시작</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'incident-sheet') {
      html = (
        '<div class="dialog-box ' + themeClass + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><div>' +
        '<h2 id="dlg-title" class="dialog-title">인시던트 공개 정보 (EX-01)</h2>' +
        '<p class="dialog-sub">열고 닫아도 작성 중인 입력과 스크롤 위치가 유지됩니다.</p>' +
        '</div></div>' +
        renderIncidentDl() +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn btn-primary" data-close-overlay="true" data-initial-focus="true">닫기</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'evidence-readonly') {
      var archive = DATA.attempt1Archive;
      var focusEventId = state.overlay.extra.eventId || 'a1-e1';
      var concept = DATA.evaluation.concepts.find(function (c) { return c.id === state.overlay.extra.conceptId; });
      html = (
        '<div class="dialog-box dialog-box-wide ' + themeClass + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title" data-readonly-attempt="' + esc(archive.attemptId) + '">' +
        '<div class="dialog-head"><div>' +
        '<div class="ro-badge-row">' +
        '<span class="badge badge-new">읽기 전용 기록</span>' +
        '<span class="badge badge-assessed">' + esc(archive.attemptId) + ' · 시도 1</span>' +
        (concept ? levelBadgeHtml(concept.level) : '') +
        '</div>' +
        '<h2 id="dlg-title" class="dialog-title">' + esc(concept ? concept.name + ' 근거 — ' : '') + '시도 1 타임라인 (읽기 전용)</h2>' +
        '<p class="dialog-sub">' + esc(archive.label) + ' · 진행 중인 시도 2의 기록과 입력 초안은 분리되어 유지됩니다.</p>' +
        '</div></div>' +
        '<div class="notice-banner" style="font-size:12px;">' +
        '<span>이전 시도(시도 1) 기록은 읽기 전용이며 수정·입력 기능이 없습니다. 닫으면 원래 평가 개념 행으로 초점이 복원됩니다.</span>' +
        '</div>' +
        '<ol class="ro-timeline" aria-label="EX-01 시도 1 읽기 전용 사건 타임라인">' +
        archive.events.map(function (evItem) {
          var isTarget = evItem.id === focusEventId;
          var cls = 'ro-event' +
            (evItem.lane === 'terminal' ? ' is-term' : '') +
            (evItem.kind === 'hint' ? ' is-hint' : '') +
            (isTarget ? ' is-target' : '');
          return (
            '<li class="' + cls + '" data-ro-event-id="' + esc(evItem.id) + '"' +
            (isTarget ? ' tabindex="-1" aria-current="true" data-initial-focus="true"' : '') + '>' +
            '<div class="ro-event-head">' +
            '<strong>' + esc(evItem.speaker) + '</strong>' +
            '<span>' +
            (isTarget ? '<span class="badge badge-in-progress" style="margin-right:6px;">평가 근거 지점</span>' : '') +
            '<span class="mono">' + esc(evItem.time) + ' · ' + esc(evItem.label) + '</span>' +
            '</span>' +
            '</div>' +
            (evItem.lane === 'terminal'
              ? '<pre class="term-output">' + esc(evItem.output) + '</pre>' + (evItem.note ? '<div class="ro-event-note">' + esc(evItem.note) + '</div>' : '')
              : '<p class="ro-event-text">' + esc(evItem.text) + '</p>') +
            '</li>'
          );
        }).join('') +
        '</ol>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn btn-primary" data-close-overlay="true">평가 결과로 돌아가기 (Esc)</button>' +
        '</div>' +
        '</div>'
      );
    } else if (t === 'cmd-palette') {
      var q = (state.overlay.extra.query || '').toLowerCase();
      var items = [
        { label: '홈으로 이동', meta: '화면', action: 'screen', val: 'home' },
        { label: 'Lab 목록으로 이동 (5건)', meta: '화면', action: 'screen', val: 'labs' },
        { label: 'EX-01 작업 공간 이어하기', meta: '진행 중', action: 'screen', val: 'workspace' },
        { label: 'EX-01 시도 1 평가 결과 보기', meta: '평가', action: 'screen', val: 'eval' },
        { label: '힌트 선택 시트 열기', meta: '작업 공간', action: 'overlay', val: 'hint' },
        { label: '타임라인 08:01 힌트 H2 근거로 이동', meta: '타임라인', action: 'beat', val: 'tl-5' },
        { label: '타임라인 08:00 du -sh 명령으로 이동', meta: '타임라인', action: 'beat', val: 'tl-4' }
      ].filter(function (it) {
        return !q || it.label.toLowerCase().indexOf(q) !== -1 || it.meta.toLowerCase().indexOf(q) !== -1;
      });
      html = (
        '<div class="dialog-box ' + themeClass + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dialog-head"><h2 id="dlg-title" class="dialog-title">명령 팔레트 (방향 C)</h2></div>' +
        '<input type="text" class="memo-input" placeholder="화면, Lab, 타임라인 항목 검색…" value="' + esc(state.overlay.extra.query || '') + '" data-cmd-search="true" data-initial-focus="true">' +
        '<ul class="cmd-list">' +
        items.map(function (it) {
          return '<li><button type="button" class="cmd-item-btn" data-cmd-act="' + it.action + '" data-cmd-val="' + it.val + '"><span>' + esc(it.label) + '</span><span class="mono" style="font-size:12px;color:var(--text-secondary);">' + esc(it.meta) + '</span></button></li>';
        }).join('') +
        '</ul>' +
        '<div class="dialog-actions">' +
        '<button type="button" class="btn" data-close-overlay="true">닫기 (Esc)</button>' +
        '</div>' +
        '</div>'
      );
    }

    root.innerHTML = html;
    root.hidden = false;

    var initFocus = root.querySelector('[data-initial-focus="true"]');
    if (initFocus) {
      initFocus.focus();
      if (t === 'evidence-readonly' && typeof initFocus.scrollIntoView === 'function') {
        initFocus.scrollIntoView({ behavior: 'auto', block: 'center' });
      }
    }
  }

  /* ========================================================================
     9. Main Render Loop + Responsive PC 1440 Scaling
     ======================================================================== */
  function renderStateControls() {
    var box = document.getElementById('state-controls');
    var opts = STATE_OPTIONS[state.screen] || [];
    box.innerHTML = opts.map(function (o) {
      var active = state.screenState === o.id;
      return '<button type="button" class="state-pill' + (active ? ' is-active' : '') + '" data-state-opt="' + o.id + '">' + esc(o.label) + '</button>';
    }).join('');
  }

  function renderDirectionBrief() {
    var m = DIRECTION_META[state.dir];
    var el = document.getElementById('direction-brief');
    el.innerHTML = '<span><strong>' + esc(m.name) + '</strong> — ' + esc(m.brief) + '</span>' +
      '<span>화면 전환·필터·타임라인 이동·메모·터미널 명령이 실제로 동작합니다.</span>';
  }

  function renderProtoFor(isMobile) {
    if (state.dir === 'a') return renderDirectionA(isMobile);
    if (state.dir === 'b') return renderDirectionB(isMobile);
    return renderDirectionC(isMobile);
  }

  function renderStage() {
    var host = document.getElementById('stage-viewport-host');
    host.className = 'stage-viewport-host' + (state.viewport === 'both' ? ' is-both' : '');

    var screenTitleMap = { home: '홈', labs: 'Lab 목록', workspace: '작업 공간', eval: '평가 결과' };
    var titlePrefix = DIRECTION_META[state.dir].name + ' · ' + screenTitleMap[state.screen];

    var html = '';
    if (state.viewport === 'pc' || state.viewport === 'both') {
      html += (
        '<div class="frame-shell" style="width:100%;">' +
        '<div class="frame-caption" style="max-width:1440px;">' +
        '<span><strong>PC 1440px</strong> — ' + esc(titlePrefix) + '</span>' +
        '<span id="pc-scale-label">100% (1440px 기준)</span>' +
        '</div>' +
        '<div class="pc-scale-outer" id="pc-scale-outer">' +
        '<div class="viewport-frame viewport-pc" id="viewport-pc-frame">' +
        renderProtoFor(false) +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }

    if (state.viewport === 'mobile' || state.viewport === 'both') {
      html += (
        '<div class="frame-shell">' +
        '<div class="frame-caption" style="width:360px;">' +
        '<span><strong>모바일 360px</strong> — ' + esc(titlePrefix) + '</span>' +
        '</div>' +
        '<div class="viewport-frame viewport-mobile" id="viewport-mobile-frame">' +
        renderProtoFor(true) +
        '</div>' +
        '</div>'
      );
    }

    host.innerHTML = html;
    fitPcViewport();
  }

  function fitPcViewport() {
    var outer = document.getElementById('pc-scale-outer');
    var frame = document.getElementById('viewport-pc-frame');
    var label = document.getElementById('pc-scale-label');
    if (!outer || !frame) return;

    frame.style.transform = 'none';
    outer.style.height = 'auto';

    var available = outer.clientWidth;
    var naturalW = 1440;
    var naturalH = frame.scrollHeight;

    if (available < naturalW && available > 200) {
      var scale = available / naturalW;
      frame.style.transform = 'scale(' + scale.toFixed(4) + ')';
      outer.style.height = Math.ceil(naturalH * scale + 8) + 'px';
      if (label) label.textContent = Math.round(scale * 100) + '% 맞춤 (기준 1440px)';
    } else {
      frame.style.transform = 'none';
      outer.style.height = 'auto';
      if (label) label.textContent = '100% 실제 크기 (1440px)';
    }
  }

  function syncToolbarActiveStates() {
    document.querySelectorAll('[data-dir]').forEach(function (b) {
      var active = b.getAttribute('data-dir') === state.dir;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-screen]').forEach(function (b) {
      var active = b.getAttribute('data-screen') === state.screen;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-viewport]').forEach(function (b) {
      var active = b.getAttribute('data-viewport') === state.viewport;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
  }

  function renderAll() {
    syncToolbarActiveStates();
    renderStateControls();
    renderDirectionBrief();
    renderStage();
  }

  /* ========================================================================
     10. Event Delegation & Interactive Actions
     ======================================================================== */
  function jumpToTarget(rawTargetId, lane) {
    state.highlightedTargetId = rawTargetId;
    if (state.dir === 'b') {
      state.bWsTab = lane === 'terminal' ? 'terminal' : 'mentor';
      state.bUnread[state.bWsTab] = 0;
    } else if (state.dir === 'a') {
      state.aMobilePane = lane === 'terminal' ? 'terminal' : 'mentor';
    }
    renderStage();

    var targetEl = document.querySelector('[data-raw-id="' + rawTargetId + '"]');
    if (targetEl && typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    setTimeout(function () {
      state.highlightedTargetId = null;
      document.querySelectorAll('.is-highlighted').forEach(function (el) {
        el.classList.remove('is-highlighted');
      });
    }, 1800);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) {
      if (e.target.id === 'overlay-root') closeOverlay();
      return;
    }

    if (btn.hasAttribute('data-dir')) {
      state.dir = btn.getAttribute('data-dir');
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-screen')) {
      state.screen = btn.getAttribute('data-screen');
      state.screenState = 'default';
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-viewport')) {
      state.viewport = btn.getAttribute('data-viewport');
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-state-opt')) {
      var opt = btn.getAttribute('data-state-opt');
      if (opt === 'open-hint') {
        openOverlay('hint');
        return;
      }
      if (opt === 'open-impact') {
        openOverlay('impact', { cmd: 'systemctl restart app' });
        return;
      }
      state.screenState = opt;
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-set-state')) {
      state.screenState = btn.getAttribute('data-set-state');
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-nav-screen')) {
      state.screen = btn.getAttribute('data-nav-screen');
      state.screenState = 'default';
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-lab-filter')) {
      state.screenState = 'default';
      state.labFilter = btn.getAttribute('data-lab-filter');
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-reset-filter')) {
      state.screenState = 'default';
      state.labFilter = 'all';
      renderAll();
      return;
    }

    if (btn.hasAttribute('data-a-labview')) {
      state.labViewA = btn.getAttribute('data-a-labview');
      renderStage();
      return;
    }

    if (btn.hasAttribute('data-lab-action')) {
      var act = btn.getAttribute('data-lab-action');
      if (act === 'workspace') {
        state.screen = 'workspace';
        state.screenState = 'default';
        renderAll();
      } else if (act === 'eval-unassessed') {
        state.screen = 'eval';
        state.screenState = 'unassessed';
        renderAll();
      } else {
        openOverlay(act);
      }
      return;
    }

    if (btn.hasAttribute('data-am-pane')) {
      var nextPane = btn.getAttribute('data-am-pane');
      if (state.aMobilePane === nextPane) return;
      var amFrame = btn.closest('.viewport-frame');
      var amFrameId = amFrame ? amFrame.id : null;
      state.aMobilePane = nextPane;
      renderStage();
      var nextAmBtn = (amFrameId ? document.getElementById(amFrameId) : document).querySelector('[data-am-pane="' + nextPane + '"]');
      if (nextAmBtn) nextAmBtn.focus();
      return;
    }

    if (btn.hasAttribute('data-toggle-am-tl')) {
      state.aMobileTimelineOpen = !state.aMobileTimelineOpen;
      renderStage();
      return;
    }

    if (btn.hasAttribute('data-b-tab')) {
      var tab = btn.getAttribute('data-b-tab');
      if (state.bWsTab === tab) return;
      var bFrame = btn.closest('.viewport-frame');
      var bFrameId = bFrame ? bFrame.id : null;
      state.bWsTab = tab;
      state.bUnread[tab] = 0;
      renderStage();
      var activeBTab = (bFrameId ? document.getElementById(bFrameId) : document).querySelector('[role="tab"][data-b-tab="' + tab + '"]');
      if (activeBTab) activeBTab.focus();
      return;
    }

    if (btn.hasAttribute('data-toggle-cflow')) {
      var cFrame = btn.closest('.viewport-frame');
      var cFrameId = cFrame ? cFrame.id : null;
      state.cFlowDir = state.cFlowDir === 'up' ? 'down' : 'up';
      renderStage();
      var scopeC = cFrameId ? document.getElementById(cFrameId) : document;
      var selectedBeatBtn = scopeC ? scopeC.querySelector('[data-c-beat="' + state.cSelectedBeatId + '"]') : null;
      if (selectedBeatBtn && typeof selectedBeatBtn.scrollIntoView === 'function') {
        selectedBeatBtn.scrollIntoView({ behavior: 'auto', block: 'nearest' });
      }
      var flowBtn = scopeC ? scopeC.querySelector('[data-toggle-cflow="true"]') : null;
      if (flowBtn) flowBtn.focus();
      return;
    }

    if (btn.hasAttribute('data-c-beat')) {
      var cBeatFrame = btn.closest('.viewport-frame');
      var cBeatFrameId = cBeatFrame ? cBeatFrame.id : null;
      state.cSelectedBeatId = btn.getAttribute('data-c-beat');
      renderStage();
      var nextBeatBtn = (cBeatFrameId ? document.getElementById(cBeatFrameId) : document).querySelector('[data-c-beat="' + state.cSelectedBeatId + '"]');
      if (nextBeatBtn) nextBeatBtn.focus();
      return;
    }

    if (btn.hasAttribute('data-tl-filter')) {
      state.timelineFilter = btn.getAttribute('data-tl-filter');
      renderStage();
      return;
    }

    if (btn.hasAttribute('data-jump-target')) {
      jumpToTarget(btn.getAttribute('data-jump-target'), btn.getAttribute('data-jump-lane'));
      return;
    }

    if (btn.hasAttribute('data-eval-event')) {
      var evId = btn.getAttribute('data-eval-event');
      var conceptId = btn.getAttribute('data-eval-concept');
      var evFrame = btn.closest('.viewport-frame');
      state.lastReturnConceptId = conceptId;
      state.lastReturnFrameId = evFrame ? evFrame.id : null;
      openOverlay('evidence-readonly', { eventId: evId, conceptId: conceptId });
      return;
    }

    if (btn.hasAttribute('data-open-overlay')) {
      openOverlay(btn.getAttribute('data-open-overlay'));
      return;
    }

    if (btn.hasAttribute('data-close-overlay')) {
      closeOverlay();
      return;
    }

    if (btn.hasAttribute('data-confirm-hint')) {
      var lv = selectedHintLevel;
      var numCurr = parseInt(state.highestHint.slice(1), 10) || 0;
      var numNew = parseInt(lv.slice(1), 10) || 0;
      if (numNew > numCurr) state.highestHint = lv;
      state.saveTime = '08:05';
      var newId = 'm-' + (state.mentorMessages.length + 1);
      var newTl = 'tl-' + (state.timeline.length + 1);
      state.mentorMessages.push({
        id: newId,
        tlId: newTl,
        speaker: '힌트 ' + lv + ' · 요청됨',
        role: 'hint',
        hintLevel: lv,
        time: state.saveTime,
        text: '힌트 ' + lv + ' 기록됨(독립 해결 제외): 현재 가설을 반증할 수 있는 추가 관측 지표를 먼저 확인해 보세요.'
      });
      state.timeline.push({
        id: newTl,
        time: state.saveTime,
        kind: 'hint',
        label: '힌트 ' + lv,
        text: lv + ' 힌트 사용 기록',
        lane: 'mentor',
        targetId: newId
      });
      state.cSelectedBeatId = newTl;
      closeOverlay();
      renderStage();
      showToast(lv + ' 힌트가 멘토 영역과 타임라인에 기록되었습니다.');
      return;
    }

    if (btn.hasAttribute('data-overlay-confirm')) {
      var cAct = btn.getAttribute('data-overlay-confirm');
      if (cAct === 'confirm-state-cmd') {
        var cmd = (state.overlay && state.overlay.extra.cmd) || 'systemctl restart app';
        state.saveTime = '08:05';
        var tid = 't-' + (state.terminalBlocks.length + 1);
        var tlid = 'tl-' + (state.timeline.length + 1);
        state.terminalBlocks.push({
          id: tid,
          tlId: tlid,
          time: state.saveTime,
          cmd: cmd,
          status: '환경 상태 변경됨',
          statusKind: 'changed',
          output: '[가상 환경] 서비스 상태가 변경되었습니다. 변경 후 영향을 관측 명령으로 검증하세요.'
        });
        state.timeline.push({
          id: tlid,
          time: state.saveTime,
          kind: 'command',
          label: '상태 변경 명령',
          text: cmd,
          lane: 'terminal',
          targetId: tid
        });
        setDraft('terminalDraft', '');
        state.cSelectedBeatId = tlid;
        closeOverlay();
        renderStage();
        showToast('가상 환경 상태 변경 명령이 실행되었습니다.');
      } else if (cAct === 'confirm-go-workspace') {
        closeOverlay();
        state.screen = 'workspace';
        state.screenState = 'default';
        renderAll();
        showToast('작업 공간으로 이동했습니다.');
      } else if (cAct === 'confirm-go-eval') {
        closeOverlay();
        state.screen = 'eval';
        state.screenState = 'default';
        renderAll();
      } else {
        closeOverlay();
        showToast('시도 중단 확인 처리(가상 시안)가 완료되었습니다.');
      }
      return;
    }

    if (btn.hasAttribute('data-cmd-act')) {
      var cmdAct = btn.getAttribute('data-cmd-act');
      var cmdVal = btn.getAttribute('data-cmd-val');
      closeOverlay();
      if (cmdAct === 'screen') {
        state.screen = cmdVal;
        state.screenState = 'default';
        renderAll();
      } else if (cmdAct === 'overlay') {
        openOverlay(cmdVal);
      } else if (cmdAct === 'beat') {
        state.screen = 'workspace';
        state.cSelectedBeatId = cmdVal;
        renderAll();
      }
    }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.hasAttribute('data-bind')) {
      updateDraft(el, e.isComposing);
    } else if (el.hasAttribute('data-cmd-search')) {
      if (state.overlay && state.overlay.type === 'cmd-palette') {
        state.overlay.extra.query = el.value;
        var pos = el.selectionStart;
        renderOverlay();
        var nextInput = document.querySelector('[data-cmd-search="true"]');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      }
    }
  });

  document.addEventListener('compositionend', function (e) {
    if (e.target.hasAttribute('data-bind')) updateDraft(e.target, false);
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.hasAttribute('data-bind-check')) {
      state[el.getAttribute('data-bind-check')] = el.checked;
    } else if (el.hasAttribute('data-pick-hint')) {
      selectedHintLevel = el.getAttribute('data-pick-hint');
      renderOverlay();
    }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    var act = form.getAttribute('data-action');
    if (!act) return;
    e.preventDefault();

    if (act === 'mentor-submit') {
      var text = (getDraft('mentorDraft') || '').trim();
      if (!text) return;
      state.saveTime = '08:05';
      var mid = 'm-' + (state.mentorMessages.length + 1);
      var tlid = 'tl-' + (state.timeline.length + 1);
      state.mentorMessages.push({
        id: mid,
        tlId: tlid,
        speaker: DATA.user,
        role: 'user',
        time: state.saveTime,
        text: text
      });
      state.timeline.push({
        id: tlid,
        time: state.saveTime,
        kind: 'obs',
        label: '반증 관측',
        text: text,
        lane: 'mentor',
        targetId: mid
      });
      setDraft('mentorDraft', '');
      state.cSelectedBeatId = tlid;
      renderStage();
      showToast(state.screenState === 'offline' ? '오프라인 상태: 기기에 보관되었습니다.' : '답변이 자동 저장되었습니다.');
    } else if (act === 'memo-submit') {
      var memo = (getDraft('memoDraft') || '').trim();
      if (!memo) return;
      state.saveTime = '08:05';
      var newTl = 'tl-' + (state.timeline.length + 1);
      state.timeline.push({
        id: newTl,
        time: state.saveTime,
        kind: state.memoAsHypothesis ? 'hypothesis' : 'memo',
        label: state.memoAsHypothesis ? '가설' : '메모',
        text: memo,
        lane: 'mentor',
        targetId: 'm-4'
      });
      setDraft('memoDraft', '');
      state.cSelectedBeatId = newTl;
      renderStage();
      showToast((state.memoAsHypothesis ? '가설' : '메모') + '가 타임라인에 자동 저장되었습니다.');
    } else if (act === 'term-submit') {
      var cmd = (getDraft('terminalDraft') || '').trim();
      if (!cmd) return;
      var firstWord = cmd.split(/\s+/)[0];
      var stateChanging = /^(systemctl|rm|truncate|kill|chmod|chown)$/.test(firstWord);
      if (stateChanging) {
        openOverlay('impact', { cmd: cmd });
        return;
      }
      var supported = DATA.supportedCommands.indexOf(firstWord) !== -1;
      state.saveTime = '08:05';
      var tid = 't-' + (state.terminalBlocks.length + 1);
      var tlid2 = 'tl-' + (state.timeline.length + 1);
      if (!supported) {
        state.terminalBlocks.push({
          id: tid,
          tlId: tlid2,
          time: state.saveTime,
          cmd: cmd,
          status: '미지원',
          statusKind: 'unsupported',
          unsupportedCmd: firstWord,
          output: ''
        });
      } else {
        state.terminalBlocks.push({
          id: tid,
          tlId: tlid2,
          time: state.saveTime,
          cmd: cmd,
          status: '성공',
          statusKind: 'ok',
          output: '[가상 출력] ' + cmd + ' 실행 완료 (읽기 전용 관측)'
        });
      }
      state.timeline.push({
        id: tlid2,
        time: state.saveTime,
        kind: 'command',
        label: supported ? '명령' : '미지원 명령',
        text: cmd,
        lane: 'terminal',
        targetId: tid
      });
      setDraft('terminalDraft', '');
      state.cSelectedBeatId = tlid2;
      if (state.dir === 'b' && state.bWsTab !== 'terminal') {
        state.bUnread.terminal += 1;
      }
      renderStage();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape') {
      if (state.overlay) {
        e.preventDefault();
        closeOverlay();
      } else if (document.activeElement && document.activeElement.classList.contains('term-input')) {
        document.activeElement.blur();
        showToast('터미널 입력 포커스를 빠져나왔습니다. Tab으로 다음 영역으로 이동할 수 있습니다.');
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && state.dir === 'c') {
      e.preventDefault();
      openOverlay('cmd-palette');
      return;
    }

    if (e.key === 'F6' && state.screen === 'workspace') {
      var landmarks = Array.prototype.slice.call(document.querySelectorAll('[data-landmark]'));
      if (landmarks.length > 0) {
        e.preventDefault();
        var idx = landmarks.findIndex(function (lm) { return lm.contains(document.activeElement); });
        var nextIdx = e.shiftKey
          ? (idx <= 0 ? landmarks.length - 1 : idx - 1)
          : (idx + 1) % landmarks.length;
        var next = landmarks[nextIdx];
        next.setAttribute('tabindex', '-1');
        next.focus();
        showToast('영역 이동: ' + next.getAttribute('data-landmark'));
      }
    }
  });

  window.addEventListener('resize', fitPcViewport);

  var galleryBar = document.querySelector('.gallery-bar');
  var options = galleryBar.querySelector('.gallery-options');
  options.addEventListener('click', function () {
    options.setAttribute('aria-expanded', String(galleryBar.classList.toggle('show-options')));
  });
  galleryBar.hidden = false;
  renderAll();
})();
