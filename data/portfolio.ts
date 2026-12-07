import { additionalProjects } from './additional-projects'
import { featuredProjects } from './featured-projects'
import { heodakDisplayBuilder } from './heodak-projects'
import type { Company, Project } from './project-types'

export { additionalProjects }
const featuredOrder = [
  'heodak',
  'heodak-display-builder',
  'aligo',
  'pdp',
  'game-bi',
  'tempo',
  'voyager-website',
]
const featuredBySlug = new Map(
  [...featuredProjects, heodakDisplayBuilder].map((project) => [
    project.slug,
    project,
  ]),
)

export const featuredProjectCards = featuredOrder.map((slug): Project => {
  const project = featuredBySlug.get(slug)
  if (!project) throw new Error(`Unknown featured project: ${slug}`)
  return project
})
export const projectPages = [...featuredProjectCards, ...additionalProjects]

export const experiences: {
  company: Company
  period: string
  highlights: string[]
}[] = [
  {
    company: '티모웍스',
    period: '2026.06 ~ 2026.11',
    highlights: [
      '한국·일본 기업용 근태관리 SaaS Tempo 단독 설계·개발 및 웹·앱 출시',
      'React Native 기반 단기 근로 매칭 앱의 iOS·Android 개발 전담, 약 3개월 내 알파 빌드 완성',
      '국가별 근태 계산 정책, 멀티테넌트, 조직별 권한 및 SaaS 구독 결제 구현',
      '모노레포 기반 공통 개발 환경, 자동화 테스트 및 CI/CD 구축',
      'AI 개발 도구의 작업 지침 작성 및 생성 코드 검증 환경 구성',
    ],
  },
  {
    company: '보이저',
    period: '2025.08 ~ 2026.04',
    highlights: [
      '프론트엔드 개발자 1인으로 백엔드 개발자 2명, 디자이너 1명과 협업하며 5개 프로젝트 수행',
      '자사 홈페이지의 Next.js 전환을 제안하고 설계부터 배포까지 담당',
      'Lighthouse 성능 점수 45점 → 98점, LCP 3.4초 → 1.1초 개선',
      '게임 BI 개발 및 약 4시간 걸리던 월간 매출 리포트 작성 자동화',
      '독립 저장소 구조와 GitHub Packages 기반 공통 인증·UI 패키지 구축',
      '인사평가 S등급 획득',
    ],
  },
  {
    company: '프레시지',
    period: '2023.11 ~ 2025.08',
    highlights: [
      '가입 회원 100만 명 이상 규모의 허닭몰 자체 커머스 플랫폼 재구축 및 정식 오픈',
      '프론트엔드 3인 팀에서 아키텍처 설계, BFF 및 모노레포 기반 공통 개발 환경 구축 주도',
      '운영자가 직접 화면을 구성하고 미리보기 및 예약 게시할 수 있는 SDUI 기반 전시 빌더 개발',
      '공통 UI 설계, 업무 분담, 일정 조율, 코드 리뷰 및 자동화 테스트 환경 구축',
      '사내 일정 관리 시스템의 달력 렌더링 속도 5배 이상 개선',
      'WMS PDA 개발 가이드 작성 및 입력·오류 처리 개선, 수요예측 시각화 MVP 개발',
      '약 30명 규모의 개발 조직 내 상대평가 최고점인 98점 획득',
    ],
  },
  {
    company: '알리는사람들',
    period: '2017.10 ~ 2023.05',
    highlights: [
      '기업용 문자·카카오 메시지 서비스 ALIGO의 프론트엔드 개발 및 운영 전담',
      'PHP·jQuery 기반 레거시 서비스에 Vue.js를 점진적으로 도입',
      '카카오 알림톡·친구톡 발송 및 템플릿 관리 기능 신규 개발',
      '수신번호 약 5만 건을 일괄 입력할 때 화면 응답성 개선 및 메시지 인코딩 오류 해결',
      'React·TypeScript 기반 차세대 ALIGO V2 아키텍처 설계 및 PM 업무 수행',
      '사내 KPI 대시보드, 고객 지원 시스템 및 메시징 API 연동용 npm 패키지 개발',
    ],
  },
  {
    company: '장플레이스랩',
    period: '2016.09 ~ 2017.06',
    highlights: [
      'AJ park 주차관리 서비스의 CEO·파트너용 화면 및 백오피스 개발',
      '기업 홈페이지 신규 구축 및 리뉴얼',
      '반응형 웹 개발 및 크로스 브라우징 대응',
    ],
  },
]

export const skillGroups = [
  {
    group: '프론트엔드',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Vue.js',
      'jQuery',
      'React Native',
      'Tailwind CSS',
      'Chart.js',
    ],
  },
  {
    group: '백엔드 및 인프라',
    items: ['PHP', 'Node.js', 'NestJS', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    group: '개발 환경',
    items: ['pnpm workspace', 'Turborepo', 'Webpack', 'GitHub Actions'],
  },
  {
    group: '테스트·UI 검증',
    items: ['Vitest', 'Playwright', 'MSW', 'Storybook', 'Chromatic'],
  },
  { group: 'AI 개발 도구', items: ['Claude Code', 'Codex'] },
]
