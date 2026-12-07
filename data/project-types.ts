export type Company =
  '티모웍스' | '보이저' | '프레시지' | '알리는사람들' | '장플레이스랩'

export type ProjectImage = {
  path: string
  width: number
  height: number
  alt: string
  caption: string
  kind?:
    | '테스트 데이터 화면'
    | '기능 재현 데모'
    | '비식별화 처리 화면'
    | '비식별화 처리된 운영 화면'
    | '공개 운영 화면'
    | '운영 화면'
}

export type ProjectFlow = {
  title: string
  source?: string
  rows: { label?: string; steps: string[] }[]
}

export type ProjectCase = {
  title: string
  problem: string
  approach: string
  implementation?: string
  result: string
  images?: ProjectImage[]
  imageLayout?: 'pair'
  flows?: ProjectFlow[]
}

export type ProjectMetric = {
  label: string
  before: string
  after: string
}

export type ProjectWorkflow = {
  title: string
  rows: { label: string; steps: string[] }[]
}

export type Project = {
  slug: string
  company: Company
  title: string
  period: string
  team: string
  role: string
  contribution: string
  status?: string
  summary: string
  highlight: string
  listingDescription?: string
  tags: string[]
  images?: ProjectImage[]
  useCoverInDetail?: boolean
  cases: ProjectCase[]
  scope?: { area: string; customer?: string; admin?: string }[]
  metrics?: { rows: ProjectMetric[]; note: string }
  workflows?: ProjectWorkflow[]
  links?: { label: string; href: string }[]
}
