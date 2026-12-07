import type { Project } from './project-types'

export const additionalProjects: Project[] = [
  {
    slug: 'part-time-app',
    company: '티모웍스',
    title: '단기 근로 매칭 앱',
    period: '2026.06 ~ 2026.09',
    team: '백엔드 1명 · 모바일 프론트엔드 1명',
    role: 'iOS·Android 앱 개발',
    contribution: '모바일 개발 100%',
    status: '알파 완료 · 출시 중단',
    summary:
      '고용주가 공고를 등록하고 근로자가 지원한 뒤 현장에서 출퇴근을 기록하는 앱입니다. React Native로 iOS와 Android 앱을 개발했습니다.',
    highlight: '약 3개월 만에 iOS·Android 알파 빌드',
    tags: ['React Native'],
    cases: [
      {
        title: '열어 둔 공고가 마감된 경우에도 상태 갱신',
        problem:
          '근로자가 공고를 보는 사이 모집이 끝나도 이미 열어 둔 화면은 계속 지원 가능한 상태로 표시됐습니다.',
        approach:
          '홈, 공고 상세, 내 지원내역에 진입하거나 돌아올 때 상태를 다시 조회했습니다. 지원 요청에서 서버가 마감 코드를 반환하면 바텀시트로 안내하고 공고를 재조회했습니다.',
        result:
          '다른 화면에서 돌아왔을 때와 지원 직전에 마감된 경우 모두 현재 공고 상태를 확인할 수 있게 했습니다.',
      },
      {
        title: '승인, QR, GPS를 조합해 체크인',
        problem:
          '사업장마다 체크인 기준이 달랐고 승인과 위치 확인처럼 여러 기준을 동시에 요구할 수 있었습니다.',
        approach:
          '고용주가 승인, QR, GPS를 개별 또는 복합 조건으로 선택하게 했습니다. 설정한 조건을 모두 충족해야 체크인을 완료하도록 했으며 위치가 일치하지 않을 때는 권한과 위치 확인 방법을 안내했습니다.',
        result:
          '두 플랫폼에서 공고 등록부터 지원, 체크인·체크아웃까지 팀 회의에서 직접 검증했습니다. 금전 거래 기능을 완료하기 전에 출시가 중단됐습니다.',
      },
      {
        title: 'iOS 바텀시트의 전환 충돌 해결',
        problem:
          'iOS에서 바텀시트를 동시에 전환하면 화면이 멈췄고 닫히는 중 이미지 선택기를 열면 앱이 종료됐습니다.',
        approach:
          '연속되는 화면은 바텀시트 한 개에서 내용만 전환했습니다. 시스템 이미지 선택기는 닫힘 완료 콜백에서 호출하고 전환 기준을 문서화했습니다.',
        result:
          '바텀시트 전환과 이미지 선택을 순서대로 처리할 수 있게 했습니다. AI가 초안을 만든 기본 UI와 E2E는 실제 화면을 캡처하고 녹화해 버튼 위치와 전환을 확인했습니다.',
      },
    ],
    workflows: [
      {
        title: '현장 체크인',
        rows: [
          {
            label: '공고부터 퇴근까지',
            steps: [
              '공고 등록',
              '지원',
              '설정한 승인·QR·GPS 조건 충족',
              '체크인',
              '체크아웃',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'platform-admin',
    company: '보이저',
    title: '플랫폼 어드민 및 공통 패키지',
    period: '2025.08 ~ 2026.03',
    team: '백엔드 1명 · 프론트엔드 1명',
    role: '관리자 권한 화면, 인증·레이아웃·UI 공통화',
    contribution: '프론트엔드 100%',
    summary:
      '별도로 배포하는 게임 운영 도구들이 인증, 레이아웃, UI를 공유하도록 했습니다.',
    highlight: 'GitHub Packages로 버전 관리 · 서비스별 독립 배포',
    tags: ['Next.js', 'TypeScript', 'shadcn/ui', 'GitHub Packages', 'pnpm'],
    cases: [
      {
        title: '서비스별 배포 일정을 유지하며 공통 기능 배포',
        problem:
          '운영 도구마다 인증과 기본 UI가 반복됐고 배포 일정도 달랐습니다.',
        approach:
          '서비스별 저장소를 유지하고 인증, 레이아웃, UI를 GitHub Packages에 버전별로 배포했습니다.',
        implementation:
          '공통 코드 변경을 새 버전으로 발행했습니다. 각 서비스는 자체 저장소에서 pnpm으로 사용할 버전을 관리했습니다.',
        result:
          '각 서비스가 사용 중인 버전을 유지하거나 새 버전으로 올릴 수 있게 했습니다. 변경 사항은 서비스별 일정에 맞춰 배포했습니다.',
        flows: [
          {
            title: '공통 패키지 발행과 서비스별 배포',
            source: 'GitHub Packages · 인증·레이아웃·UI를 버전별로 발행',
            rows: [
              {
                label: '운영툴 A',
                steps: ['v1.2 → v1.3 업데이트', '새 버전으로 배포'],
              },
              {
                label: '운영툴 B',
                steps: ['v1.2 유지', '기존 배포 유지'],
              },
              {
                label: '러브라이브 BI',
                steps: ['v1.3 선택 적용', '자체 일정에 맞춰 배포'],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'eterna-gm',
    company: '보이저',
    title: '에테르나 GM Tool',
    period: '2025.08 ~ 2026.03',
    team: '백엔드 1명 · 프론트엔드 1명',
    role: 'GM 운영 화면과 DB 프로시저를 호출하는 Next.js API Route 개발',
    contribution: '프론트엔드 100%',
    summary:
      '게임 서버의 요청 처리 부담을 줄이기 위해 GM Tool의 운영 요청 경로를 게임 서버 애플리케이션과 분리했습니다. GM Tool의 Next.js API Route에서 게임 서버팀이 작성한 MySQL 프로시저를 호출하도록 구현했습니다.',
    highlight:
      'Next.js API Route에서 MySQL 프로시저를 호출해 운영 요청 경로 분리',
    tags: ['Next.js', 'TypeScript', 'MySQL'],
    images: [
      {
        path: '/projects/eterna-gm.webp',
        width: 2517,
        height: 1412,
        alt: '블러 처리된 에테르나 GM Tool 유저 검색 화면',
        caption: '유저 검색 화면을 블러 처리했습니다.',
      },
    ],
    cases: [
      {
        title: '게임 서버와 GM 운영 요청 경로 분리',
        problem:
          '유저 검색과 계정 관리 같은 운영 요청까지 게임 서버에서 처리하면, 플레이어 요청을 처리하는 서버에 추가 부하가 생길 수 있었습니다.',
        approach:
          'GM Tool의 서버 측에 Next.js API Route를 두고, 이 경로에서 게임 서버팀이 작성한 MySQL 프로시저를 직접 호출하도록 설계했습니다.',
        implementation:
          'Next.js API Route에서 프로시저를 호출하고 처리 결과를 GM 화면에 반환했습니다. 운영팀이 이 화면에서 유저를 검색하고 닉네임·계정 상태를 변경하거나 공지를 편집할 수 있도록 연결했습니다.',
        result:
          'GM 운영 요청을 별도 경로에서 처리해 게임 서버 애플리케이션에 운영 요청 처리 부하가 더해지는 것을 방지했습니다.',
        flows: [
          {
            title: 'GM 운영 요청 처리 경로',
            rows: [
              {
                steps: [
                  'GM Tool 운영 화면',
                  'Next.js API Route',
                  'MySQL 프로시저 호출',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'voyager-platform',
    company: '보이저',
    title: '게임 플랫폼 홈페이지',
    period: '2025.08 ~ 2026.03',
    team: '백엔드 1명 · 프론트엔드 1명',
    role: '게임 홍보 페이지, 회원 화면, Unity WebView 연동 및 가이드 작성',
    contribution: '프론트엔드 100%',
    summary:
      '에테르나 홍보 페이지와 회원가입·로그인·계정 찾기 화면을 개발했습니다. 회원 기능을 Unity WebView에 연동하고, 웹과 게임 클라이언트 사이에서 주고받는 메시지와 데이터 형식을 가이드로 정리했습니다.',
    highlight: '한국어·영어·일본어 지원 · Unity WebView 회원 기능 연동',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    cases: [
      {
        title: 'Unity WebView 회원 기능 연동과 가이드 작성',
        problem:
          '브라우저와 게임 내 WebView에서 회원 화면을 함께 사용하려면, Unity 클라이언트가 웹에서 처리한 로그인 결과를 받아 후속 동작을 수행할 수 있어야 했습니다.',
        approach:
          '회원가입과 계정 관리는 웹에서 처리하고, 로그인 성공·실패와 WebView 닫기 요청은 UniWebView 채널 메시지로 Unity에 전달하도록 역할을 나눴습니다.',
        implementation:
          '좁은 WebView와 일반 브라우저에서 사용할 수 있도록 회원 화면을 반응형으로 개발했습니다. Unity 개발자가 연동할 수 있도록 이벤트별 데이터 형식과 전송 시점을 README 가이드에 정리했습니다.',
        result:
          '회원 화면을 브라우저와 게임에서 함께 사용하고, Unity에서 로그인 결과와 WebView 닫기 요청을 각각 처리할 수 있게 했습니다.',
        images: [
          {
            path: '/projects/voyager-platform/login.webp',
            width: 467,
            height: 831,
            alt: '이메일과 비밀번호 입력, 회원가입, 비밀번호 찾기가 있는 게임 플랫폼 로그인 화면',
            caption: '게임 플랫폼의 모바일 로그인 화면입니다.',
          },
          {
            path: '/projects/voyager-platform/unity-guide.webp',
            width: 1130,
            height: 1441,
            alt: '로그인 성공·실패와 WebView 닫기 이벤트의 데이터 형식이 적힌 Unity 연동 가이드',
            caption: 'Unity 개발자를 위해 작성한 WebView 연동 가이드입니다.',
          },
        ],
        imageLayout: 'pair',
      },
      {
        title: '에테르나 다국어 홍보 페이지 개발',
        problem:
          '한국어·영어·일본어 이용자가 각 언어로 게임 정보를 확인하고 해당 플랫폼의 스토어를 찾을 수 있어야 했습니다.',
        approach:
          '언어별로 게임 소개를 제공하고, 같은 화면에서 이용 환경에 맞는 스토어로 이동할 수 있도록 구성했습니다.',
        result:
          '에테르나 홍보 페이지에서 게임 소개와 Steam·App Store·Google Play 이동 버튼을 제공했습니다.',
        images: [
          {
            path: '/projects/voyager-platform/promotion.webp',
            width: 2048,
            height: 1168,
            alt: '에테르나 일본어 게임 홍보 페이지',
            caption:
              '게임 로고와 플랫폼별 스토어 버튼이 표시된 일본어 홍보 화면입니다.',
          },
        ],
      },
    ],
  },
  {
    slug: 'frame',
    company: '프레시지',
    title: 'FRAME AI 솔루션',
    period: '2024.10 ~ 2024.11',
    team: '백엔드 1명 · 프론트엔드 1명',
    role: '수요예측 MVP 프론트엔드 설계·개발, 결과 조회 및 시각화',
    contribution: '프론트엔드 100%',
    status: 'MVP',
    summary:
      '실무자가 수요예측 결과와 상품별 판매율·원가율을 조회하고 비교하는 화면을 개발했습니다.',
    highlight: '약 2개월 만에 비즈니스 검증용 MVP 개발',
    tags: ['React', 'TypeScript', 'Chart.js'],
    images: [
      {
        path: '/projects/frame.webp',
        width: 800,
        height: 450,
        alt: '프레시지 FRAME 로고와 시뮬레이션 완료 문구가 표시된 소개 이미지',
        caption: '프레시지 FRAME 공개 소개 이미지입니다.',
      },
    ],
    cases: [
      {
        title: '예측 데이터를 비교하는 화면 구현',
        problem:
          '수요예측 결과가 사업에 활용 가능한지 확인하려면 담당자가 데이터를 조회하고 비교할 수 있어야 했습니다.',
        approach:
          '데이터의 변화는 차트로 비교하고 상품별 값은 상세 테이블에서 확인하도록 했습니다.',
        implementation:
          'React·TypeScript로 조회 화면을 만들고 API와 연동했습니다. Chart.js로 상품별 판매율·원가율과 수요예측 결과를 시각화했습니다.',
        result:
          '사업팀이 예측 결과를 검토할 수 있는 MVP를 약 2개월 만에 완성했습니다.',
      },
    ],
  },
  {
    slug: 'wms-pda',
    company: '프레시지',
    title: 'WMS PDA 개발 가이드 및 리팩터링',
    period: '2024.03 ~ 2024.04',
    team: '프론트엔드 2명',
    role: '신규 PDA 프로젝트 아키텍처 초안 설계, 개발 가이드 작성, 기존 코드 리팩터링',
    contribution: '프론트엔드 약 60%',
    summary:
      '신규 PDA 프로젝트의 아키텍처 초안을 설계하고 개발 가이드를 작성했습니다. 기존 물류 PDA의 입력과 오류 처리 코드도 리팩터링했습니다.',
    listingDescription:
      '신규 PDA 아키텍처 초안과 개발 가이드를 작성하고 물류 작업자용 입력 화면과 오류 처리 코드를 개선했습니다.',
    highlight: '물류 단말 화면의 입력과 오류 처리 기준 정리',
    tags: ['JavaScript', 'jQuery'],
    cases: [
      {
        title: '물류 단말 코드의 처리 기준 정리',
        problem:
          '화면마다 입력과 오류 처리 방식이 달라 수정할 때마다 기존 동작을 확인해야 했습니다.',
        approach:
          '신규 PDA 프로젝트의 아키텍처 초안을 설계하고 화면마다 공통으로 적용할 입력·오류 처리 기준을 개발 가이드에 정리했습니다.',
        implementation:
          '화면에 흩어진 공통 함수와 CSS를 모듈로 분리하고 물류 작업자용 입력 화면과 오류 처리 코드를 리팩터링했습니다.',
        result:
          '새 화면과 기존 화면에서 공통 코드를 재사용하고 입력과 오류 처리에 같은 기준을 적용할 수 있게 됐습니다.',
      },
    ],
  },
  {
    slug: 'heodak-legacy',
    company: '프레시지',
    title: '기존 허닭몰 운영 및 기능 개선',
    period: '2023.11 ~ 2025.05',
    team: '프론트엔드 2명',
    role: '메이크샵 서비스 운영, 팀원 개발 가이드 작성 및 코드 리뷰',
    contribution: '프론트엔드 약 30%',
    summary:
      '메이크샵 기반 허닭몰을 팀원과 함께 운영하고 기존 화면과 리소스 로딩을 개선했습니다.',
    highlight: '공통 개발 가이드와 팀원 코드 리뷰로 중복 리소스 로딩 개선',
    tags: ['메이크샵', 'JavaScript', 'jQuery'],
    cases: [
      {
        title: '운영 중인 쇼핑몰의 중복 리소스 줄이기',
        problem:
          '서로 다른 버전의 같은 라이브러리를 중복으로 불러왔습니다. 초기 화면에 필요 없는 이미지와 스크립트도 바로 불러왔습니다.',
        approach:
          '라이브러리 버전 통일, 이미지 지연 로딩, 스크립트 최적화 기준을 팀 개발 가이드에 정리했습니다.',
        implementation:
          '팀원이 수정한 코드에 가이드가 적용됐는지 검토하고 중복으로 불러오는 리소스를 정리했습니다.',
        result: '불필요한 리소스 요청을 줄여 페이지 로딩을 개선했습니다.',
      },
    ],
  },
  {
    slug: 'hd-market',
    company: '프레시지',
    title: 'HD마켓 기능 개선',
    period: '2023.11 ~ 2024.05',
    team: '프론트엔드 1명',
    role: '상품 목록, 회원가입, 선물 결제 오류 대응',
    contribution: '프론트엔드 100%',
    summary:
      '상품 탐색과 회원가입을 개선하고 선물 결제 오류의 재현 조건을 정리했습니다.',
    highlight: '회원가입 단계 축소 · 목록 이미지 지연 로딩',
    tags: ['Laravel', 'JavaScript', 'jQuery'],
    cases: [
      {
        title: '상품 탐색과 가입 절차 개선',
        problem:
          '상품 목록의 정렬과 이미지 로딩에 손볼 부분이 있었고 가입 절차도 여러 단계로 나뉘어 있었습니다.',
        approach:
          '상품 정렬을 수정하고 목록 이미지에 지연 로딩을 적용했습니다. 회원가입 화면의 단계를 줄이고 선물 결제 오류를 재현할 수 있는 사례를 정리했습니다.',
        result:
          '회원가입 단계가 줄었고 화면 밖 상품 이미지는 필요할 때 불러오도록 했습니다.',
      },
    ],
  },
  {
    slug: 'fresheasy-sites',
    company: '프레시지',
    title: '기업 사이트 유지보수',
    period: '2023.11 ~ 2024.05',
    team: '프론트엔드 2명',
    role: '기업 홈페이지와 잡스시스템 화면 유지보수',
    contribution: '프론트엔드 약 30%',
    summary:
      '기업 홈페이지와 잡스시스템 사이트의 화면을 개편하고 기존 코드를 정리했습니다.',
    highlight: '기업 홈페이지 리뉴얼 및 기존 코드 리팩터링',
    listingDescription:
      '프레시지 기업 홈페이지 및 잡스시스템 유지보수, 디자인 리뉴얼과 코드 리팩터링',
    tags: ['JavaScript', 'jQuery', 'PHP'],
    cases: [
      {
        title: '기존 기업 사이트 화면 개편',
        problem:
          '운영 중인 기업 홈페이지와 잡스시스템의 기존 화면을 수정해야 했습니다.',
        approach:
          '기존 PHP·jQuery 환경에서 요청받은 화면을 리뉴얼하고 관련 코드를 정리했습니다.',
        result:
          '개편한 화면을 반영했습니다. 이후에 수정하기 쉽도록 코드 구조도 정리했습니다.',
      },
    ],
  },
  {
    slug: 'aligo-v2',
    company: '알리는사람들',
    title: 'ALIGO V2',
    period: '2021.12 ~ 2022.06',
    team: '백엔드 3명 · 프론트엔드 1명',
    role: '프론트엔드 개발, PM 및 일정 조율',
    contribution: '프론트엔드 100%',
    status: '출시 전 종료',
    summary:
      '차세대 문자 서비스의 React·TypeScript 기반 화면과 렌더링 구조를 구현하고 개발 범위와 일정을 조율했습니다.',
    highlight: '대용량 파일 백그라운드 처리 및 소켓 기반 완료 알림',
    tags: ['React', 'TypeScript', 'Laravel Mix', 'Inertia.js', 'Socket.io'],
    cases: [
      {
        title: '대용량 파일 처리 중 다른 화면 사용 가능',
        problem:
          '대용량 파일을 처리하는 동안 화면에서 완료를 기다려야 하는 절차를 개선하고 싶었습니다.',
        approach:
          'Laravel Mix와 Inertia.js로 빌드·SSR 환경을 구성했습니다. 처리는 백그라운드로 넘기고 완료 상태를 소켓 알림으로 받도록 구현했습니다.',
        result:
          '사용자가 다른 작업을 계속하면서 업로드 처리 결과를 알림으로 확인하도록 했습니다. 프로젝트는 출시 전에 종료됐습니다.',
      },
    ],
  },
  {
    slug: 'aligo-kpi',
    company: '알리는사람들',
    title: '사내 KPI 대시보드',
    period: '2022.07 ~ 2023.03',
    team: '백엔드 1명 · 풀스택 1명',
    role: '지표 화면, REST API 및 Google OAuth 로그인',
    contribution: '프론트엔드 100% · 백엔드 개발 참여',
    summary:
      '서비스 성장과 고객 상담 지표를 조회하는 사내 대시보드를 개발했습니다.',
    highlight: 'AARRR·HEART·CS 지표를 한 대시보드에서 조회',
    tags: ['Vue 3', 'TypeScript', 'Koa.js', 'MySQL', 'Google OAuth 2.0'],
    cases: [
      {
        title: '사내 팀에서 관리할 수 있는 지표 조회 도구',
        problem:
          '서비스와 상담 지표를 같은 화면에서 살펴볼 수 있는 사내 도구가 필요했습니다.',
        approach:
          '팀 개발자가 익숙한 Vue를 선택했습니다. 지표 화면과 Koa.js REST API를 설계하고 Google OAuth 로그인을 구현했습니다.',
        result:
          '로그인 후 AARRR, HEART, 고객 상담 지표를 한곳에서 조회할 수 있게 했습니다.',
      },
    ],
  },
  {
    slug: 'hey-gorae',
    company: '알리는사람들',
    title: '사내 칭찬 플랫폼 헤이고래',
    period: '2021.11 ~ 2022.01',
    team: '백엔드 개발자 1명과 공동 개발 · 총 2명',
    role: 'Slack 칭찬 집계와 웹 화면 갱신',
    contribution: '전체 개발 약 50%',
    summary:
      'Slack에서 동료에게 보낸 칭찬을 집계하고 웹 화면에서 실시간으로 확인하도록 개발했습니다.',
    highlight: 'Slack 메시지 집계 결과를 웹에 실시간 반영',
    tags: ['Node.js', 'Express', 'MongoDB', 'Socket.io'],
    cases: [
      {
        title: 'Slack에서 발생한 칭찬을 웹에 전달',
        problem:
          'Slack에서 주고받는 칭찬을 모아 별도 화면에서 바로 확인하고 싶었습니다.',
        approach:
          'Slack Bot과 Webhook으로 칭찬을 집계하고 처리 결과가 Socket.io를 통해 웹으로 전달되도록 구현했습니다.',
        result:
          '사용자가 페이지를 새로고침하지 않고 집계 결과를 확인할 수 있게 했습니다.',
      },
    ],
  },
  {
    slug: 'aj-park',
    company: '장플레이스랩',
    title: 'AJ park 주차관리 서비스',
    period: '2016.09 ~ 2017.06 (재직 기간)',
    team: '프론트엔드 2명',
    role: 'CEO·파트너용 화면과 백오피스 프론트엔드',
    contribution: '프론트엔드 30%',
    summary:
      '주차관리 서비스의 CEO용 화면, 파트너용 화면과 운영 백오피스 개발에 참여했습니다.',
    highlight: 'CEO·파트너용 주차관리 화면 개발',
    tags: ['JavaScript', 'jQuery', 'HTML', 'CSS'],
    cases: [
      {
        title: '이용자별 주차관리 화면',
        problem:
          'CEO와 파트너, 운영자가 각자 필요한 주차관리 정보를 확인할 화면이 필요했습니다.',
        approach:
          '역할별 화면과 백오피스 프론트엔드 개발을 팀원과 나눠 맡았습니다. 주요 브라우저에서 동작을 확인했습니다.',
        result: '이용자 유형에 맞는 주차관리 화면을 구현했습니다.',
      },
    ],
  },
  {
    slug: 'okban',
    company: '장플레이스랩',
    title: '옥반식품 홈페이지 구축',
    period: '2016.09 ~ 2017.06 (재직 기간)',
    team: '프론트엔드 1명',
    role: '홈페이지 프론트엔드 개발',
    contribution: '프론트엔드 100%',
    summary: '옥반식품 홈페이지의 프론트엔드를 개발했습니다.',
    highlight: '반응형 기업 홈페이지 구축',
    tags: ['JavaScript', 'jQuery', 'HTML', 'CSS'],
    cases: [
      {
        title: '기업 홈페이지의 반응형 화면 구현',
        problem:
          '기업 홈페이지를 서로 다른 화면 크기와 브라우저에서 볼 수 있어야 했습니다.',
        approach:
          'CSS로 화면 폭에 맞춰 레이아웃을 조정하고 주요 브라우저에서 표시 상태를 확인했습니다.',
        result: '옥반식품 홈페이지 프론트엔드를 구축했습니다.',
      },
    ],
  },
  {
    slug: 'jangplace-website',
    company: '장플레이스랩',
    title: '장플레이스랩 자사 홈페이지 리뉴얼',
    period: '2016.09 ~ 2017.06 (재직 기간)',
    team: '프론트엔드 1명',
    role: '홈페이지 리뉴얼과 반응형 화면 구현',
    contribution: '프론트엔드 100%',
    summary: '웹 에이전시의 자사 홈페이지를 리뉴얼했습니다.',
    highlight: '반응형 웹 개발 및 IE8 이상 크로스 브라우징 대응',
    tags: ['JavaScript', 'jQuery', 'HTML', 'CSS'],
    cases: [
      {
        title: '자사 홈페이지 리뉴얼',
        problem: '기존 자사 홈페이지의 화면을 개편할 필요가 있었습니다.',
        approach:
          'HTML, CSS, JavaScript로 반응형 화면을 구현하고 여러 브라우저에서 표시와 동작을 검사했습니다.',
        result: '개편한 자사 홈페이지의 프론트엔드를 구현했습니다.',
      },
    ],
  },
]
