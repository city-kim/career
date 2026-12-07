import type { ProjectImage } from './project-types'

function image(
  file: string,
  width: number,
  height: number,
  kind: NonNullable<ProjectImage['kind']>,
  alt: string,
  caption: string,
): ProjectImage {
  return { path: `/projects/${file}`, width, height, kind, alt, caption }
}

const test = '테스트 데이터 화면'
const demo = '기능 재현 데모'
const masked = '비식별화 처리된 운영 화면'

export const caseImages = {
  cart: image(
    'heodak/cart.webp',
    632,
    1947,
    test,
    '자사 배송과 업체 배송 상품이 구분된 장바구니',
    '자사 배송 안에서도 묶음배송 그룹이 나뉘며 상품과 옵션을 개별 선택할 수 있습니다.',
  ),
  delivery: image(
    'heodak/delivery.webp',
    621,
    1942,
    test,
    '업체별 무료배송과 유료배송 예시',
    '같은 주문에서도 판매자와 배송 그룹에 따라 배송비가 달라집니다.',
  ),
  order: image(
    'heodak/order.webp',
    627,
    1945,
    test,
    '배송지와 주문 상품, 쿠폰을 확인하는 주문서',
    '배송지와 할인 조건이 바뀌면 임시 주문을 갱신합니다. 주문자와 배송지 정보는 가렸습니다.',
  ),
  credits: image(
    'heodak/credits.webp',
    621,
    1945,
    test,
    '적립금과 예치금 사용 및 결제수단 선택',
    '할인과 결제수단을 변경하는 주문서 하단입니다.',
  ),
  refund: image(
    'heodak/refund.webp',
    1752,
    1466,
    masked,
    '상품별 반품 대상과 결제수단별 환불액을 확인하는 운영 화면',
    '왼쪽에서 대상 상품과 배송비를 확인하고 오른쪽에서 결제수단별 환불액을 검토합니다.',
  ),
  products: image(
    'heodak/products.gif',
    868,
    1344,
    test,
    '상품 선택 팝업에서 가상화 목록을 스크롤하는 영상',
    '목업 상품 5,000건으로 스크롤과 상품 선택을 시연했습니다.',
  ),
  display: image(
    'heodak/display-builder.webp',
    2397,
    1601,
    test,
    '전시 템플릿 편집과 오른쪽 고객 웹 미리보기',
    '모듈을 배치하면서 같은 렌더러가 그린 고객 화면을 확인합니다.',
  ),
  friendtalk: image(
    'aligo/friendtalk.webp',
    1366,
    1657,
    demo,
    '엑셀형 수신 대상 입력과 수신자별 친구톡 미리보기',
    '엑셀 붙여넣기, 대치문자 열 구성과 수신자별 미리보기를 시연합니다.',
  ),
  template: image(
    'aligo/template.webp',
    1471,
    1857,
    demo,
    '알림톡 템플릿 폼과 메시지 미리보기',
    '메시지 유형에 따라 입력 폼이 바뀌고 변수와 버튼 설정이 미리보기에 반영됩니다.',
  ),
  encoding: image(
    'aligo/encoding.webp',
    1392,
    1637,
    masked,
    '발송할 수 없는 특수 공백을 알리는 문자 작성 화면',
    '본문에 지원하지 않는 공백이 들어 있으면 발송 전에 경고를 표시합니다.',
  ),
  sales: image(
    'game-bi/sales.webp',
    2315,
    1822,
    '비식별화 처리 화면',
    '기간별 매출 상세를 보여주는 복합 차트',
    '기간·플랫폼별 매출과 관련 지표를 비교하는 화면입니다. 집계 수치는 블러 처리되어 있습니다.',
  ),
  retention: image(
    'game-bi/retention.webp',
    2670,
    1737,
    '비식별화 처리 화면',
    '접속 집단별 잔존율을 표시하는 리텐션 히트맵',
    '가입 시점에 따른 잔존율을 비교하는 화면입니다. 집계 수치는 블러 처리되어 있습니다.',
  ),
  report: image(
    'game-bi/report.webp',
    772,
    1737,
    '비식별화 처리 화면',
    '플랫폼별 집계를 셀 병합과 서식으로 정리한 월간 엑셀 보고서',
    '보고서 양식을 보여주기 위해 집계 수치 열을 가렸습니다.',
  ),
  policy: image(
    'tempo/policy.webp',
    1837,
    1250,
    '운영 화면',
    '근무시간·휴게시간·출근 유예를 설정하는 화면',
    '기업 관리자가 정책에 사용할 출퇴근 기준, 휴게 구간과 지각 유예 시간을 설정합니다.',
  ),
  attendance: image(
    'tempo/attendance.webp',
    2210,
    1922,
    masked,
    '개인별 출퇴근과 실근로시간을 확인하는 화면',
    '출퇴근 기록과 월간 집계 화면입니다. 직원 식별 정보와 근무지·위치 열을 가렸습니다.',
  ),
  schedule: image(
    'pdp/schedule.webp',
    2252,
    1842,
    test,
    '구성원별 업무와 휴무가 날짜별로 배치된 일정표',
    '목업 일정과 휴무를 같은 달력에 표시했습니다. 구성원 이름은 가렸습니다.',
  ),
}
