import { caseImages } from './case-images'
import type { Project } from './project-types'

const heodakProjectFacts = {
  company: '프레시지',
  period: '2024.05 ~ 2025.06',
  team: '백엔드 6명 · 프론트엔드 3명',
  status: '정식 오픈',
} as const

export const heodakProject: Project = {
  ...heodakProjectFacts,
  slug: 'heodak',
  title: '차세대 허닭몰 재구축',
  role: '고객 웹 아키텍처·BFF, 상품·장바구니·결제, 관리자 공통 UI와 환불 처리',
  contribution: '프론트엔드 약 60%',
  summary:
    '메이크샵 기반 허닭몰을 자체 커머스 플랫폼으로 재구축했습니다. 고객 웹의 상품·장바구니·결제 흐름과 관리자 주문·환불 화면을 개발했습니다.',
  highlight: '가입 회원 100만 명 이상 · 최근 1년 활성 사용자 약 20만 명',
  tags: [
    'Next.js',
    'TypeScript',
    'TanStack Query',
    'pnpm',
    'Turborepo',
    'shadcn/ui',
    'TanStack Virtual',
    'MSW',
    'Storybook',
    'Chromatic',
    'Vitest',
    'Playwright',
  ],
  images: [
    {
      path: '/projects/heodak-shop.webp',
      width: 1100,
      height: 619,
      alt: '배너와 상품 목록이 표시된 허닭몰 고객용 홈',
      caption: '고객용 홈 화면입니다. 기존 MSW 테스트 응답으로 렌더링했습니다.',
    },
  ],
  useCoverInDetail: false,
  cases: [
    {
      title: '셀러·배송정책별 장바구니',
      problem:
        '자사 배송과 여러 업체의 배송 상품이 한 장바구니에 담겼습니다. 같은 셀러 상품도 묶음배송 조건이 다르면 배송비를 따로 계산해야 했습니다.',
      approach:
        '서버 응답을 먼저 자사 배송과 업체 배송으로 나누고 셀러와 묶음배송 그룹별로 정리했습니다. 배송비와 주문금액은 서버가 계산한 값을 사용했습니다.',
      implementation:
        '단품·묶음·패키지 상품을 구분하고 전체·그룹·개별 상품 단위로 선택할 수 있게 했습니다. 그룹별 주문금액, 배송비, 무료배송까지 남은 금액을 표시하고 상품 선택이나 수량을 바꾸면 장바구니를 다시 조회해 최신 금액을 반영했습니다.',
      result:
        '고객이 배송 그룹별 비용을 보면서 상품을 고를 수 있게 했습니다. 배송비 계산 규칙은 서버 한 곳에서 관리했습니다.',
      images: [caseImages.cart, caseImages.delivery],
      imageLayout: 'pair',
      flows: [
        {
          title: '장바구니 표시 및 갱신',
          rows: [
            {
              steps: [
                '장바구니 API 응답',
                '셀러·배송정책별 그룹 구성',
                '그룹별 카드 표시',
                '상품 선택·수량 변경',
                '장바구니 재조회·금액 갱신',
              ],
            },
          ],
        },
      ],
    },
    {
      title: '주문·결제 API 체이닝',
      problem:
        '회원 여부와 일반·정기구독 주문 유형에 따라 필요한 요청이 달랐습니다. 배송지나 적용 혜택을 바꾸면 주문금액도 다시 확인해야 했습니다.',
      approach:
        '앞 요청의 응답이 필요한 경우에는 성공 응답을 받은 뒤 다음 요청을 보냈습니다. 결제수단 목록처럼 독립적으로 조회할 수 있는 요청은 분리했고 필수 요청이 최종 실패하면 다음 단계로 넘어가지 않았습니다.',
      implementation:
        '임시 주문번호로 주문서를 조회하고 결제 응답에 따라 외부 인증 또는 완료 처리로 분기했습니다. 쿠폰·적립금·예치금 변경에는 300ms 디바운스를 적용하고 저장 성공 후 임시 주문을 재조회했습니다. 결제수단을 바꾸면 이전 카드사·은행 선택을 초기화했습니다.',
      result:
        '서버에서 배송지와 혜택 변경을 반영한 주문 상태를 다시 받아 결제를 진행했습니다. 연속 입력으로 같은 요청을 반복해서 보내는 횟수도 줄였습니다.',
      images: [caseImages.order, caseImages.credits],
      imageLayout: 'pair',
      flows: [
        {
          title: '주문과 결제 흐름',
          rows: [
            {
              label: '회원 결제',
              steps: [
                '임시 주문 생성',
                '주문서·혜택 정보 조회',
                '결제 요청',
                '외부 인증 또는 완료 처리',
                '결제 결과 조회',
              ],
            },
            {
              label: '비회원 결제',
              steps: [
                '임시 주문 생성',
                '주문서 조회·배송지 입력',
                '결제 요청',
                '외부 인증 또는 완료 처리',
                '결제 결과 조회',
              ],
            },
            {
              label: '주문 조건 변경',
              steps: [
                '배송지·할인 변경',
                '변경 저장',
                '임시 주문 재조회',
                '주문금액 갱신',
              ],
            },
          ],
        },
      ],
    },
    {
      title: '상품 유형별 옵션 검증과 이관 데이터 처리',
      problem:
        '구매 바텀시트에서 옵션이 없는 상품이 중복 추가되는 일이 있었습니다. 이관한 묶음 상품에 구성품이 빠진 경우도 있었습니다.',
      approach:
        '상품 유형에 따라 추가 조건을 나누고 묶음 구성과 재고를 구매 목록에 담기 전에 확인했습니다.',
      implementation:
        '무옵션 단품·패키지는 한 번만 자동 추가하고 묶음은 구성품 재고의 최솟값으로 구매 수량을 제한했습니다.',
      result:
        '같은 상품이 중복으로 추가되거나 구성품이 빠진 묶음 상품이 주문 단계로 넘어가는 일을 막았습니다.',
    },
    {
      title: '부분 취소 시 환불액 자동 계산',
      problem:
        '주문에서 일부 상품을 취소하면 배송비 차감 여부에 따라 결제수단별 환불액이 달라졌습니다. 운영자가 여러 결제수단의 환불액을 각각 계산해야 했습니다.',
      approach:
        '선택한 상품과 배송비 차감 여부에 따라 환불액을 자동으로 계산하고, 서버가 반환한 환불 가능 금액을 검증 기준으로 삼았습니다.',
      implementation:
        'PG 환불액과 환불 예치금·적립금·CJ포인트를 자동으로 계산해 표시했습니다. 음수 입력과 환불 한도 초과를 검증하고 처리 중에는 중복 제출을 차단했습니다.',
      result:
        '운영자는 배송비 차감 여부에 따라 자동으로 갱신되는 결제수단별 환불액을 확인할 수 있게 됐습니다.',
      images: [caseImages.refund],
    },
    {
      title: '관리자 공통 가상화 테이블',
      problem:
        '관리자 화면마다 비슷한 테이블과 모달을 따로 만들었습니다. 상품 선택 팝업에서는 긴 목록을 훑어 여러 상품을 골라야 했습니다.',
      approach:
        '화면별 설정은 TypeScript 제네릭으로 받고 공통 테이블에는 TanStack Virtual을 적용해 보이는 행 위주로 렌더링했습니다.',
      implementation:
        '헤더·바디·버튼과 이벤트를 화면별로 구성하고 다중 선택 상태를 관리했습니다. 팝업별 BroadcastChannel로 선택 결과를 전달하고 표준 모달 레이아웃을 재사용했습니다.',
      result:
        '상품·회원·쿠폰 등 여러 관리자 화면에서 테이블을 재사용했습니다. 보이는 행 위주로 렌더링해 수만 건 규모의 목록에서도 탐색과 다중 선택을 지원했습니다.',
      images: [caseImages.products],
    },
    {
      title: '프론트엔드 아키텍처 설계 및 개발 리딩',
      problem:
        '고객·운영자·판매자 앱을 병행 개발하면서 인증, 화면 구성, API 연동 기준을 일관되게 관리해야 했습니다.',
      approach:
        'Next.js BFF에서 인증과 백엔드 연동을 처리하고 Turborepo와 pnpm workspace로 앱과 공통 패키지를 관리했습니다.',
      implementation:
        'HttpOnly·Secure 쿠키를 적용했습니다. shadcn/ui 기반 공통 컴포넌트를 Storybook·Chromatic으로 검증하고 MSW 응답으로 API 개발과 화면 개발을 병행했습니다. Vitest·Playwright를 CI에 연결하고 프론트엔드 3인 팀의 업무 분담·일정 조율·코드 리뷰를 맡았습니다.',
      result:
        '여러 앱에서 공통 UI·타입·유틸리티를 재사용했고, 프론트엔드와 백엔드의 개발 완료 시점 차이를 약 1주일로 유지했습니다. CJ포인트 도입 중 발생한 결제금액 오류를 E2E 테스트로 배포 전에 발견했습니다.',
      images: [
        {
          path: '/projects/heodak/architecture.webp',
          width: 1521,
          height: 362,
          alt: '고객용·운영자용·판매자용 웹의 공통 의존성과 고객용 웹의 Next.js BFF 호출 경로를 보여주는 모노레포 구성도',
          caption:
            '세 웹 애플리케이션이 공통 UI·타입·유틸리티와 개발·검증 도구를 공유합니다. 고객용 웹은 Next.js BFF를 통해 백엔드 API를 호출합니다.',
        },
      ],
    },
  ],
  scope: [
    {
      area: '카테고리',
      customer: '계층형 카테고리 탐색',
      admin: '표준 카테고리와 전시 카테고리 관리',
    },
    {
      area: '상품',
      customer:
        '상품 상세, 옵션·묶음·추가상품 선택, 구매 조건과 품절·재입고 상태 표시',
      admin:
        '상품 등록·수정, 가격·재고·판매 상태·노출 채널 관리, 상품 일괄 변경',
    },
    {
      area: '장바구니',
      customer:
        '회원·비회원 및 일반·정기구독 장바구니, 수량·추가상품 변경, 선택 상품 주문',
    },
    {
      area: '주문·결제',
      customer:
        '바로구매·장바구니에서 주문서 진입, 회원·비회원 입력 분기, 배송지·혜택 적용, 카드·간편결제·가상계좌 선택, 결제 결과 표시',
      admin: '주문 내역·상세 및 상품별 할인·배송 정보 조회',
    },
    {
      area: '배송·취소·반품',
      admin: '배송 상태 변경, 취소·반품 요청 접수와 승인·철회',
    },
    {
      area: '정기구독',
      customer: '구독 상품 선택, 배송 일정 설정, 결제 카드 등록',
    },
    { area: '회원·인증', customer: '배송지 관리' },
    {
      area: '프로모션',
      customer: '이벤트 화면',
      admin: '이벤트 응모자·당첨자 관리, 타임특가 운영',
    },
    { area: '리뷰', customer: '상품 리뷰 조회·작성' },
    { area: '정산', admin: '공급사별 주문·정산 조회' },
  ],
  links: [
    { label: '허닭몰 전시 빌더', href: '/projects/heodak-display-builder/' },
  ],
}

export const heodakDisplayBuilder: Project = {
  ...heodakProjectFacts,
  slug: 'heodak-display-builder',
  title: '허닭몰 전시 빌더',
  role: '고객 웹 전시 렌더러, 관리자 편집·미리보기·예약 게시',
  contribution: '재구축 전체 프론트엔드 약 60%',
  summary:
    '운영자가 템플릿·모듈·컴포넌트를 조합해 홈과 기획전을 편집하는 도구를 개발했습니다. 운영 화면에서 고객 웹과 같은 렌더러로 결과를 미리 보고 노출 기간을 예약할 수 있습니다.',
  highlight: '홈 배너와 기획전을 운영자가 직접 편집·미리보기·예약 게시',
  tags: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Pragmatic Drag and Drop',
    'MSW',
  ],
  images: [
    {
      path: '/projects/heodak-builder.webp',
      width: 1120,
      height: 635,
      alt: '허닭몰 운영자 전시 템플릿 편집 화면',
      caption:
        '테스트 데이터로 재현한 전시 빌더입니다. 편집 영역을 중심으로 잘라낸 화면입니다.',
    },
  ],
  useCoverInDetail: false,
  cases: [
    {
      title: 'SDUI 기반 전시 빌더 개발',
      problem:
        '메이크샵에서는 배너 교체나 기획전 변경을 요청받은 개발자가 게시 시각에 맞춰 화면을 직접 수정했습니다.',
      approach:
        '행사마다 구성이 달라 서버가 전달한 전시 데이터로 화면을 조합하는 SDUI 방식을 선택했습니다. 고객 웹과 운영자 미리보기에는 동일한 React 렌더러와 타입을 사용했습니다.',
      implementation:
        '운영자가 템플릿 안에서 모듈과 컴포넌트를 드래그 앤 드롭으로 배치하고 게시 시작·종료 시각을 예약하게 했습니다. 백엔드 개발자와 전시 데이터 사전 생성 방식을 협의하고 S3에서 주기적으로 갱신되는 가격·재고·쿠폰 데이터를 반영했습니다.',
      result:
        '배너 교체나 기획전 변경을 개발자에게 요청하던 운영자가 전시 화면을 직접 구성하고 미리 본 뒤 게시를 예약할 수 있게 됐습니다.',
      images: [caseImages.display],
      flows: [
        {
          title: '전시 구성에서 렌더링까지',
          rows: [
            {
              steps: [
                '템플릿',
                '모듈',
                '컴포넌트',
                '공통 렌더러',
                '고객 웹과 운영자 미리보기',
              ],
            },
          ],
        },
      ],
    },
    {
      title: '상품·카테고리·쿠폰 선택을 전시 편집에 연결',
      problem:
        '상품이나 쿠폰을 별도 팝업에서 선택할 때 결과를 돌려줄 편집 항목을 구분해야 했습니다.',
      approach: '팝업마다 편집 화면과 통신할 고유 채널을 뒀습니다.',
      implementation:
        '상품·카테고리·쿠폰 선택 결과를 팝업별 BroadcastChannel을 통해 편집 화면에 전달했습니다.',
      result:
        '운영자가 팝업에서 고른 값을 편집 중인 전시 항목에 바로 반영할 수 있게 됐습니다.',
    },
  ],
  scope: [
    {
      area: '전시',
      customer: '홈 배너, 베스트, 브랜드관, 테마관, 기획전, 타임특가 렌더링',
      admin: '템플릿·모듈·컴포넌트 배치, 고객 화면 미리보기, 노출 예약',
    },
  ],
  links: [{ label: '차세대 허닭몰 재구축', href: '/projects/heodak/' }],
}
