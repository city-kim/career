import { assetPath } from '@/lib/asset-path'
import { SectionHeading } from './shared'

const results = [
  {
    lead: '가입 회원 ',
    emphasis: '100만 명 이상 규모의 허닭몰 재구축 및 정식 오픈',
    tail: ', 프론트엔드 3인 팀 개발 리딩',
    slug: 'heodak',
  },
  {
    lead: '한국·일본 근태관리 SaaS Tempo의 설계·개발을 전담해 ',
    emphasis: '웹·iOS·Android 서비스 출시',
    slug: 'tempo',
  },
  {
    lead: 'Next.js 기반 홈페이지 재구축 및 최적화를 통해 ',
    emphasis: 'Lighthouse 45점 → 98점, LCP 3.4초 → 1.1초',
    tail: ' 개선',
    slug: 'voyager-website',
  },
  {
    lead: '달력 렌더링 구조를 개선해 동일 데이터 기준 ',
    emphasis: '렌더링 속도 5배 이상 향상',
    slug: 'pdp',
  },
  {
    lead: '게임 BI 월간 매출 리포트 자동화를 통해 ',
    emphasis: '약 4시간 걸리던 리포트 작성을 버튼 한 번으로 대체',
    slug: 'game-bi',
  },
  {
    lead: 'SDUI 기반 전시 빌더를 개발해 개발팀에 의존하던 배너 교체·기획전 게시 업무를 운영자가 직접 처리하도록 개선',
    slug: 'heodak-display-builder',
  },
  {
    lead: '대량 데이터 검증 작업을 분할해 ',
    emphasis: '약 5만 건의 수신번호 처리 중 브라우저 응답 지연 개선',
    slug: 'aligo',
  },
  {
    lead: '모노레포·BFF·공통 UI 패키지 설계를 통한 서비스 간 코드 재사용 및 개발 환경 표준화',
    slug: 'heodak',
  },
]

export function ResultsSection() {
  return (
    <section className="portfolio-section" id="results">
      <SectionHeading>핵심 성과</SectionHeading>
      <ul className="grid gap-x-8 gap-y-5 border-y border-zinc-300 py-5 md:grid-cols-2 dark:border-zinc-700">
        {results.map(({ lead, emphasis, tail, slug }) => (
          <li key={lead}>
            <a
              href={assetPath(`/projects/${slug}/`)}
              className="block text-sm leading-6 text-zinc-700 underline-offset-4 hover:underline focus-visible:underline dark:text-zinc-300"
            >
              {lead}
              {emphasis && (
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {emphasis}
                </strong>
              )}
              {tail}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
