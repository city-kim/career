import { caseImages } from './case-images'
import { heodakProject } from './heodak-projects'
import type { Project } from './project-types'

export const featuredProjects: Project[] = [
  heodakProject,
  {
    slug: 'tempo',
    company: '티모웍스',
    title: 'Tempo 근태관리 SaaS',
    period: '2026.06 ~ 2026.11',
    team: '풀스택 개발 1명',
    role: '관리자 웹, 직원용 앱, 백엔드, 배포',
    contribution: '개발 100%',
    status: '웹·앱 출시',
    summary:
      '사내 근태 도구를 한국·일본 기업을 위한 근태관리 SaaS로 확장했습니다. 관리자 웹과 직원용 앱을 만들고 근태 계산과 구독 결제도 개발했습니다.',
    highlight: '웹 공개 9월 12일 · Google Play 9월 15일 · App Store 9월 21일',
    tags: [
      'Next.js',
      'TypeScript',
      'React Native',
      'Expo',
      'NestJS',
      'PostgreSQL',
      'Vitest',
      'Playwright',
      'Sentry',
      'pnpm',
      'GitHub Actions',
      'Docker',
    ],
    images: [
      {
        path: '/projects/tempo-dashboard.webp',
        width: 1120,
        height: 713,
        alt: '출퇴근 기록과 근태 현황이 표시된 Tempo 웹 대시보드',
        caption:
          'Tempo 공식 소개 사이트에 공개된 대시보드입니다. 이름과 하단 신청 내역을 이미지에서 제거했습니다.',
      },
    ],
    useCoverInDetail: false,
    cases: [
      {
        title: '국가별 근태 정책 및 계산 오류 개선',
        problem:
          '한국·일본의 근무시간, 법정 휴게, 점심시간, 부분휴가와 출근 유예를 함께 적용할 때 지각과 실근로시간 계산이 틀리는 경우가 있었습니다.',
        approach:
          '정책 조합마다 예외를 추가하면 계산 기준이 흩어질 수 있어 휴가 구간을 먼저 확정한 뒤 근무·휴게 정책을 적용했습니다.',
        implementation:
          '휴가를 차감하는 로직과 실근로시간에서 휴게시간을 빼는 로직을 분리해 공통 패키지에서 관리했습니다. Vitest로 정책 조합을 검증했습니다.',
        result:
          '정책이 겹치는 경우의 지각·실근로시간 계산 오류를 해결했습니다. 출퇴근 변경, 휴가 수정, 관리자 정정에 같은 계산 기준을 적용했습니다.',
        images: [caseImages.policy, caseImages.attendance],
        flows: [
          {
            title: '근무 정책이 근태 기록에 반영되는 과정',
            rows: [
              {
                steps: [
                  '기업별 근무 정책 설정',
                  '휴가 구간 확정',
                  '근무·휴게 정책으로 계산',
                  '직원별 근태 기록 및 집계',
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'AI 개발 도구 활용 및 코드 품질 검증',
        problem:
          'AI 개발 도구가 공통 패키지를 거치지 않고 직접 import하거나 여러 화면에 같은 데이터 요청을 반복해서 만드는 경우가 있었습니다.',
        approach:
          '반복해서 설명하던 규칙을 Claude Code·Codex 공통 작업 지침으로 정리하고 개발 절차와 영역별 검토 기준을 함께 관리했습니다.',
        implementation:
          '패키지 의존성, 기업별 데이터 격리, 보안 규칙을 문서화하고 개발 스킬 7종과 리뷰 에이전트 6종을 구성했습니다. 반복 위반은 ESLint로 차단하고 생성 코드는 직접 리뷰하고 자동화 테스트로 검증했습니다.',
        result:
          '멀티에이전트 리뷰에서 식별한 결함 28건을 모두 수정했습니다. 위치 정확도 노출, 계정 전환 시 위치 재전송, 캐시 만료 처리 오류가 포함됐습니다.',
        flows: [
          {
            title: '생성 코드 검증 절차',
            rows: [
              {
                steps: [
                  '공통 작업 지침·개발 스킬',
                  'ESLint·영역별 에이전트 리뷰',
                  '개발자 직접 검토 및 수정',
                  '자동화 테스트',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '웹·앱 공통 아키텍처와 기업별 권한',
        problem:
          '운영자 웹, 기업 관리자·직원용 웹과 모바일 앱에서 동일한 근태 정책을 유지하고 기업별 데이터 접근 범위와 사용자 권한을 구분해야 했습니다.',
        approach:
          '웹과 앱이 타입과 도메인 로직을 공유하도록 모노레포를 선택했습니다. 기업별로 데이터를 격리하고 권한을 검증하도록 멀티테넌트 구조를 설계했습니다.',
        implementation:
          'pnpm workspace에서 공통 타입·유틸리티·근태 계산 로직을 패키지로 분리했습니다. 기업별 역할과 권한, 요금제별 기능 제어, 구독 결제와 인원 변동에 따른 일할 청구를 구현했습니다.',
        result:
          '여러 앱에 같은 공통 정책 변경 사항을 반영해 웹과 앱에서 동일한 계산 기준을 유지했습니다.',
      },
      {
        title: '조직별 권한과 구독 기능을 서버까지 적용',
        problem:
          '외부 기업이 가입하면서 조직별 데이터를 격리해야 했습니다. 같은 조직에서도 역할과 요금제에 따라 사용할 수 있는 메뉴와 기능이 달랐습니다.',
        approach:
          '메뉴 노출, 페이지 접근, API 요청에 같은 역할별 권한 기준을 적용했습니다. 요금제별 기능 제어와 인원 변동에 따른 일할 청구를 구현하고 직원용 앱에 GPS 출퇴근, 휴가 신청, 결재 기능을 추가했습니다.',
        result:
          '2026년 9월 12일 웹을 공개했습니다. 직원용 앱은 9월 15일 Google Play, 9월 21일 App Store에 출시했습니다. 출시 후 급여, 월말정산, 증명서 발급은 베타로 제공했습니다.',
      },
      {
        title: '배포 전 검사와 배포 후 모니터링',
        problem:
          '웹과 앱, API를 혼자 개발하는 상황에서 근태 정책을 수정할 때마다 주요 기능의 회귀를 확인해야 했습니다.',
        approach:
          'AI가 생성한 코드를 직접 검토하고 커밋 전에는 린트와 타입 검사를 실행하도록 구성했습니다. GitHub Actions와 Docker로 배포를 자동화하고 CI/CD에서 단위, 스모크, Playwright E2E 테스트를 실행했습니다.',
        result:
          '배포 전에는 계산 규칙과 주요 사용자 흐름을 검사했습니다. 배포 뒤에는 Sentry로 오류와 성능을 추적할 수 있었습니다.',
      },
    ],
    links: [
      { label: 'Tempo 공식 소개', href: 'https://tempo.timo.work/ko' },
      {
        label: 'Tempo 직원용 앱 · Google Play',
        href: 'https://play.google.com/store/apps/details?id=work.timo.tempo',
      },
      {
        label: 'Tempo 직원용 앱 · App Store',
        href: 'https://apps.apple.com/kr/app/tempo/id6806928346',
      },
    ],
  },
  {
    slug: 'voyager-website',
    company: '보이저',
    title: '보이저 공식 홈페이지 리뉴얼',
    period: '2025.08 ~ 2026.03',
    team: '프론트엔드 1명',
    role: '리뉴얼 제안, 기술 선정, 구현, 배포',
    contribution: '프론트엔드 100%',
    status: '공개',
    summary:
      '로딩 성능과 디자인 구현에 제약이 있던 WordPress 기반 홈페이지를 Next.js로 재구축했습니다.',
    highlight: 'Lighthouse 성능 45점 → 98점 · LCP 3.4초 → 1.1초',
    tags: [
      'Next.js App Router',
      'TypeScript',
      'Motion+',
      'Swiper',
      'Lighthouse',
    ],
    images: [
      {
        path: '/projects/voyager-website.webp',
        width: 1100,
        height: 619,
        kind: '공개 운영 화면',
        alt: '리뉴얼 후 보이저 공식 홈페이지 메인 화면',
        caption:
          '리뉴얼 이후의 공개 화면입니다. 2026년 2월 23일 웹 아카이브에서 캡처했습니다.',
      },
    ],
    cases: [
      {
        title: '초기 화면에 필요한 JavaScript 줄이기',
        problem:
          '워드프레스 템플릿으로 만든 메인 페이지는 초기 로딩이 느렸습니다. 게임마다 다른 콘텐츠와 인터랙션을 배치하기에도 레이아웃 제약이 있었습니다.',
        approach:
          '정적 콘텐츠가 많아 초기 로딩과 검색 노출을 고려해 Next.js의 정적 생성을 선택했습니다.',
        implementation:
          '다국어 콘텐츠를 사전 생성하고 Swiper와 영상 등 상호작용 영역만 클라이언트 컴포넌트로 분리했습니다. 이미지를 해상도별 WebP로 제공하고 Pretendard 가변 폰트의 다이나믹 서브셋을 적용했습니다.',
        result:
          '동일한 데스크톱 측정 조건에서 Lighthouse 성능 점수가 45점에서 98점으로, LCP가 3.4초에서 1.1초로 개선됐습니다. 디자이너와 정한 디자인 토큰을 적용해 게임 갤러리, 뉴스, 채용 화면과 반응형 레이아웃을 구현했습니다.',
      },
    ],
    metrics: {
      note: '개선 전후 홈페이지 메인 화면을 Chrome DevTools의 Lighthouse로 측정했습니다. 두 측정 모두 같은 데스크톱 설정에서 네트워크 제한 없이 진행했습니다.',
      rows: [
        { label: 'Lighthouse 성능', before: '45점', after: '98점' },
        { label: 'FCP', before: '1.5초', after: '0.5초' },
        { label: 'LCP', before: '3.4초', after: '1.1초' },
        { label: 'CLS', before: '0.013', after: '0' },
      ],
    },
    links: [
      {
        label: '개선 전 홈페이지 · 2025년 10월',
        href: 'https://web.archive.org/web/20251011225825/https://www.voyagergames.gg/ko/',
      },
      {
        label: '개선 후 홈페이지 · 2026년 2월',
        href: 'https://web.archive.org/web/20260223175931/https://www.voyagergames.gg/ko/',
      },
    ],
  },
  {
    slug: 'game-bi',
    company: '보이저',
    title: '러브라이브 게임 BI',
    period: '2025.08 ~ 2026.03',
    team: '백엔드 1명 · 프론트엔드 1명',
    role: '운영 대시보드와 월간 엑셀 리포트 개발',
    contribution: '프론트엔드 100%',
    status: '사내 운영',
    summary:
      '한국·일본 사업 및 운영 담당자가 매출, 잔존율, 퍼널을 조회하는 대시보드를 개발했습니다. 매달 SQL로 조회한 데이터를 엑셀에 옮겨 만들던 매출 리포트를 BI에서 바로 내려받도록 했습니다.',
    highlight:
      '월간 매출 리포트 작성 자동화 · 약 4시간 → 버튼 한 번으로 다운로드',
    tags: [
      'Next.js',
      'TypeScript',
      'TanStack Query',
      'Google Charts',
      'ExcelJS',
      'Nginx',
    ],
    images: [
      {
        path: '/projects/game-bi.webp',
        width: 1100,
        height: 619,
        alt: '가상 매출 데이터가 들어간 게임 BI 대시보드와 엑셀 다운로드 버튼',
        caption: '원본 UI에 가상 매출 데이터를 넣어 재현한 화면입니다.',
      },
    ],
    useCoverInDetail: false,
    cases: [
      {
        title: '게임 사업 데이터 가공 및 시각화',
        problem:
          '한국·일본 사업 및 운영 담당자가 매출, 리텐션, 퍼널을 기간과 플랫폼별로 조회할 화면이 필요했습니다.',
        approach:
          'REST API에서 받은 통계 응답을 지표별로 가공하고 비교할 데이터의 특성에 맞춰 차트 유형을 선택했습니다.',
        implementation:
          '기간·플랫폼 필터와 매출 복합 차트, 접속 집단별 리텐션 히트맵을 구현했습니다.',
        result:
          '사업·운영 담당자가 여러 사업 지표를 BI에서 조회하고 비교할 수 있도록 했습니다.',
        images: [caseImages.sales, caseImages.retention],
      },
      {
        title: '기존 엑셀 서식을 유지하면서 월간 매출 리포트 자동화',
        problem:
          '운영팀은 매달 개발팀에 매출 리포트를 요청했습니다. SQL로 데이터를 조회하고 가공해 기존 엑셀 양식으로 작성하는 데 약 4시간이 걸렸습니다.',
        approach:
          'BI가 이미 사용하는 플랫폼별 통계 데이터를 재사용해 집계 기준과 기존 보고서 양식을 유지했습니다.',
        implementation:
          '플랫폼·지표별로 데이터를 가공하고 ExcelJS로 셀 병합과 서식을 재현했습니다. 도입 초기에 수작업 보고서와 자동 생성 보고서의 집계 수치를 비교해 검산했습니다.',
        result:
          '운영자는 BI에서 조회 기간을 고른 뒤 버튼 한 번으로 월간 보고서를 내려받을 수 있게 됐습니다.',
        images: [caseImages.report],
        flows: [
          {
            title: '월간 매출 리포트 작성 전후',
            rows: [
              {
                label: '개선 전 · 약 4시간 소요',
                steps: ['SQL 조회 요청', '데이터 전달', '엑셀 수작업'],
              },
              {
                label: '개선 후 · 버튼 한 번',
                steps: ['BI에서 기간 선택', '보고서 자동 생성', '다운로드'],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'pdp',
    company: '프레시지',
    title: 'PDP 일정 관리 시스템',
    period: '2024.01 ~ 2024.03',
    team: '백엔드 3명 · 프론트엔드 1명',
    role: '프론트엔드 설계, 팀원별 업무·휴무 일정 관리 캘린더, 빌드 환경',
    contribution: '프론트엔드 100%',
    summary:
      '팀원별 상품 개발 일정과 휴무를 한 화면에서 확인할 수 있는 사내 도구를 개발했습니다. 일정 하나를 시작일부터 종료일까지 이어지는 요소 하나로 표시했습니다.',
    highlight: '동일 데이터 기준 달력 렌더링 속도 5배 이상 향상',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Webpack'],
    images: [
      {
        path: '/projects/pdp-schedule.webp',
        width: 1280,
        height: 720,
        alt: '담당자별 패키지 업무와 휴무를 날짜별로 표시한 PDP 일정표',
        caption: '원본 일정 화면을 가상의 업무와 휴무 데이터로 재현했습니다.',
      },
    ],
    useCoverInDetail: false,
    cases: [
      {
        title: '날짜별 셀을 일정의 시작·종료 좌표로 변경',
        problem:
          '여러 구성원의 업무 일정과 휴무를 한 달력에 표시했습니다. 팀원과 조회 기간이 늘면서 날짜별 DOM 셀 생성에 시간이 걸렸습니다.',
        approach:
          'React.memo를 이미 적용한 상태였습니다. 페이지네이션과 가상화도 검토했지만 넓은 기간을 한 번에 보는 업무에 맞춰 DOM 요소 수를 줄이기로 했습니다.',
        implementation:
          '일정 시작일과 종료일을 화면상 위치와 너비로 계산하고 각 업무와 휴무를 하나의 기간 요소로 렌더링했습니다.',
        result:
          '1개월 범위에 약 20명의 일정을 50건씩 표시하며 같은 데이터로 비교했습니다. 달력 렌더링 속도가 5배 이상 개선됐습니다.',
        images: [caseImages.schedule],
        flows: [
          {
            title: '달력의 DOM 구조 변경 전후',
            rows: [
              {
                label: '개선 전',
                steps: [
                  '구성원별 행',
                  '날짜별 DOM 셀 생성',
                  '셀마다 일정 표시',
                ],
              },
              {
                label: '개선 후',
                steps: [
                  '구성원별 행',
                  '일정 시작·종료 좌표와 너비 계산',
                  '일정당 요소 하나 렌더링',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'aligo',
    company: '알리는사람들',
    title: 'ALIGO 문자·카카오 메시지 서비스',
    period: '2017.10 ~ 2023.05',
    team: '백엔드 5명 · 프론트엔드 1명',
    role: '카카오 메시지 발송 화면 신규 개발, 문자 서비스 운영',
    contribution: '프론트엔드 100%',
    status: '상용 서비스 운영',
    summary:
      'PHP·CodeIgniter 기반 메시징 서비스 ALIGO의 프론트엔드 개발과 운영을 5년 8개월간 담당했습니다. Vue.js를 점진적으로 도입하고 알림톡·친구톡 발송 화면과 문자 인코딩 사전 검증 기능을 개발했습니다.',
    highlight: '수신번호 약 5만 건 일괄 처리 시 UI 응답성 개선',
    tags: ['PHP', 'CodeIgniter', 'jQuery', 'Vue.js', 'Node.js', 'Express'],
    images: [
      {
        path: '/projects/aligo.webp',
        width: 1100,
        height: 619,
        alt: '알리고 공개 사이트 메인 화면',
        caption:
          '2026년 9월에 캡처한 공개 메인 화면입니다. 재직 당시 발송 화면과 별도입니다.',
      },
    ],
    useCoverInDetail: false,
    cases: [
      {
        title: '엑셀형 수신 대상 입력 및 대량 데이터 처리',
        problem:
          '엑셀로 관리하던 수신번호 약 5만 건을 한꺼번에 붙여넣으면 화면이 멈췄습니다. 번호 검증과 하이픈 처리가 메인 스레드를 오래 점유했기 때문입니다.',
        approach:
          'Web Worker도 검토했습니다. 당시 구현에서 데이터 전달·직렬화 비용을 고려해 메인 스레드의 작업을 짧게 나눠 순차 처리하는 방식을 선택했습니다.',
        implementation:
          '엑셀에서 복사한 내용을 붙여넣으면 수신자 표를 채우고 대치문자별 입력 열과 수신자별 미리보기를 구성했습니다. 검증과 가공은 약 1,000건 단위로 나눠 setTimeout으로 실행했습니다.',
        result:
          '분할 작업 사이에 브라우저가 화면 렌더링과 입력 이벤트를 처리할 수 있었습니다. 대량 데이터를 처리하는 동안 화면 응답성도 개선됐습니다.',
        images: [caseImages.friendtalk],
        flows: [
          {
            title: '대량 수신번호 처리 전후',
            rows: [
              {
                label: '개선 전',
                steps: [
                  '50,000건 일괄 검증·가공',
                  '메인 스레드 점유',
                  'UI 응답 지연',
                ],
              },
              {
                label: '개선 후',
                steps: [
                  '약 1,000건씩 분할',
                  '분할 사이 렌더링·이벤트 처리',
                  'UI 응답성 개선',
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Vue.js 점진 도입과 알림톡 템플릿 관리',
        problem:
          'PHP·jQuery 환경에서는 데이터가 바뀔 때마다 DOM을 직접 갱신해 화면 코드를 재사용하고 유지보수하기 어려웠습니다.',
        approach:
          '기존 페이지에 점진적으로 적용할 수 있는 Vue.js를 선택했습니다.',
        implementation:
          '관리자 문의 관리에 Vue.js를 먼저 적용했습니다. 이어 알림톡 템플릿 관리와 발송 화면에서 유형별 폼, 변수·버튼 설정, 입력값과 메시지 미리보기를 연동했습니다.',
        result:
          '기존 서비스를 운영하면서 신규 기능의 상태 관리와 화면 갱신 방식을 개선했습니다. 사용자는 편집 중 발송 형태를 미리 보고 저장한 템플릿을 다시 사용할 수 있게 됐습니다.',
        images: [caseImages.template],
      },
      {
        title: '문자 인코딩 오류 해결',
        problem:
          'UTF-8 웹 화면에서 정상으로 보이던 일부 반각 문자와 문서의 특수 공백이 EUC-KR 발송 환경에서는 물음표로 바뀌었습니다.',
        approach:
          '사용자가 발송 전에 확인할 수 있도록 문자 입력 단계와 발송 직전에 검사했습니다.',
        implementation:
          '유니코드 범위와 정규표현식으로 지원하지 않는 문자를 찾아 안내하고 제거·치환할 수 있게 했습니다.',
        result:
          '사용자가 발송 전에 문제가 되는 문자를 찾을 수 있게 했습니다. 개선 이후 같은 문자 깨짐 문제로 들어온 고객 문의는 없었습니다.',
        images: [caseImages.encoding],
      },
      {
        title: '고객 상담과 API 연동을 지원',
        problem:
          '문자 발송 고객이 견적서를 발급받거나 발송 API를 연동하려면 각각 별도 절차가 필요했습니다.',
        approach:
          '예상 발송량에 따른 충전 금액 계산과 견적서 자동 발행을 구현했습니다. 채널톡과 고객 정보 API를 연동하고 Node.js에서 문자·카카오 메시지 API를 호출할 수 있는 패키지를 만들었습니다.',
        result:
          '고객은 웹에서 견적서를 발행하고 Node.js 프로젝트에서 npm 패키지로 메시지 API를 연동할 수 있게 됐습니다.',
      },
    ],
    links: [
      { label: 'ALIGO V2 아키텍처 설계', href: '/projects/aligo-v2/' },
      { label: '알리고 공개 사이트', href: 'https://smartsms.aligo.in/' },
      {
        label: 'Node.js API 패키지 · npm',
        href: 'https://www.npmjs.com/package/aligoapi',
      },
    ],
  },
]
