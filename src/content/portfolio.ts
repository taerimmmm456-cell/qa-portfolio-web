export type Project = {
  number: string;
  status: 'Completed' | 'In Progress';
  name: string;
  problem: string;
  change: string;
  judgment?: string;
  result?: string;
  roles: string[];
  cta: string;
  href: string;
  sourceHref?: string;
};

export const projects: Project[] = [
  {
    number: '01',
    status: 'Completed',
    name: 'PASS TEST Portal',
    problem: '테스트 페이지를 찾아 입력하고, 환경을 바꿔 결과를 확인하는 일이 반복됐습니다.',
    change: '결합·단독인증과 QR 검증을 포털 한곳에서 실행하고 결과를 확인할 수 있게 했습니다.',
    judgment: '새 요청이 실패해도 이전 결과가 성공으로 표시되지 않도록 실행별로 결과를 나눴습니다.',
    roles: ['검증 범위·사용 흐름 설계', '실패와 결과 판정 검증', 'QA Monitor 연동'],
    cta: '포털 상세 보기 →',
    href: '/projects/pass-automation-tool/',
    sourceHref: '/projects/pass-automation-tool/#result',
  },
  {
    number: '02',
    status: 'Completed',
    name: 'PASS AI Bot / QA Helper',
    problem: '처음 맡는 업무는 무엇부터 확인할지, 어떤 말로 검색할지 막막할 수 있었습니다.',
    change: '검색어를 몰라도 업무 단계별 메뉴에서 가이드와 체크리스트를 찾을 수 있게 했습니다.',
    roles: ['업무 단계별 메뉴 설계', '로컬 자료 검색', 'AI 추가 질문 흐름'],
    cta: 'QA Helper 설계 보기 →',
    href: '/projects/pass-ai-bot/#helper',
  },
];

export const evidence = [
  {
    number: '01',
    title: 'QA Process & Career',
    message: '기획서가 서로 맞지 않을 때 확인한 항목과, 빌드 문제로 테스트를 멈춘 기준을 정리했습니다.',
    keywords: ['요구사항 검토', '빌드 확인', '회귀 범위'],
    href: '/evidence/qa-process-career/',
    cta: 'QA 판단 사례 보기 →',
  },
  {
    number: '02',
    title: 'Game QA',
    message: '신규 스킬의 문제가 기존 스킬에도 생기는지 확인했습니다. 스쿼드 편성에서는 저장 전후와 예외 상황을 나눠 테스트했습니다.',
    keywords: ['연동 검증', '상태 변화', '예외 조건'],
    href: '/evidence/game-qa/',
    cta: 'QA 판단 사례 보기 →',
  },
];

export const qaDomains = ['게임', 'HW/SW 연동', '이커머스', '인증·결제'];

export const qaCoverage = [
  '요구사항 검토',
  '테스트 설계',
  '테스트 수행',
  '결함·회귀 검증',
  '결과 공유·라이브 QA',
];
