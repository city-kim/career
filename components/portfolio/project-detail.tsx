import type { Project } from '@/data/project-types'
import { assetPath } from '@/lib/asset-path'
import { CaseFlow, ProjectCaseSection } from './project-case'
import { ProjectBackButton } from './project-back-button'
import { TechnologyChips } from './technology-chips'

const sentenceSegmenter = new Intl.Segmenter('ko', { granularity: 'sentence' })

function renderParagraphs(text: string) {
  return Array.from(sentenceSegmenter.segment(text), ({ segment, index }) => (
    <p key={index}>{segment.trim()}</p>
  ))
}

export function ProjectDetail({ project }: { project: Project }) {
  const facts = [
    { label: '회사', value: project.company },
    { label: '기간', value: project.period },
    { label: '개발 인원', value: project.team },
    { label: '기여율', value: project.contribution },
    { label: '담당 범위', value: project.role },
    ...(project.status ? [{ label: '상태', value: project.status }] : []),
  ]
  const cases = project.cases.map((item, index) => ({
    ...item,
    images:
      item.images ??
      (index === 0 && project.useCoverInDetail !== false
        ? project.images
        : undefined),
  }))
  const hasImages = cases.some((item) => item.images?.length)

  return (
    <main
      id="portfolio-content"
      tabIndex={-1}
      className="paper-site relative isolate px-3 pt-14 pb-16 sm:px-8 sm:pt-18 sm:pb-24"
    >
      <article
        className={`mx-auto w-full bg-white px-4 py-5 wrap-anywhere break-keep sm:px-8 sm:py-8 lg:px-10 dark:bg-zinc-900 ${hasImages ? 'max-w-[100rem]' : 'max-w-5xl'}`}
      >
        <nav aria-label="프로젝트 탐색">
          <ProjectBackButton />
        </nav>
        <div className="mt-8 min-w-0 sm:mt-10">
          <header>
            <h1 className="font-heading text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <div className="mt-4 space-y-1.5 text-base leading-8 text-zinc-700 sm:text-lg dark:text-zinc-300">
              {renderParagraphs(project.summary)}
            </div>
            <p className="mt-4 border-l-4 border-zinc-400 pl-4 text-base leading-7 font-semibold">
              {project.highlight}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-zinc-300 py-4 sm:grid-cols-3 sm:gap-x-6 sm:py-5 dark:border-zinc-700">
              {facts.map(({ label, value }) => (
                <div
                  key={label}
                  className={label === '담당 범위' ? 'col-span-2' : ''}
                >
                  <dt className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 font-medium sm:text-base">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5">
              <h2 className="mb-2 text-sm font-semibold">기술 스택</h2>
              <TechnologyChips items={project.tags} />
            </div>
          </header>

          {project.metrics && (
            <section className="detail-section" aria-labelledby="metrics-title">
              <h2 id="metrics-title" className="detail-heading">
                성능 측정 결과
              </h2>
              <div className="overflow-x-auto border-y border-zinc-300 dark:border-zinc-700">
                <table
                  className="w-full text-left text-sm sm:text-base"
                  aria-describedby="metrics-note"
                >
                  <thead className="border-b border-zinc-300 dark:border-zinc-700">
                    <tr>
                      <th scope="col" className="p-3 sm:px-5">
                        지표
                      </th>
                      <th scope="col" className="p-3 sm:px-5">
                        개선 전
                      </th>
                      <th scope="col" className="p-3 sm:px-5">
                        개선 후
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {project.metrics.rows.map(({ label, before, after }) => (
                      <tr key={label}>
                        <th scope="row" className="p-3 font-medium sm:px-5">
                          {label}
                        </th>
                        <td className="p-3 tabular-nums sm:px-5">{before}</td>
                        <td className="p-3 font-semibold tabular-nums sm:px-5">
                          {after}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div
                id="metrics-note"
                className="mt-3 space-y-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
              >
                {renderParagraphs(project.metrics.note)}
              </div>
            </section>
          )}

          <section className="detail-section" aria-labelledby="cases-title">
            <h2 id="cases-title" className="detail-heading">
              문제 해결 사례
            </h2>
            <ol className="grid gap-8 sm:gap-10">
              {cases.map((item) => (
                <ProjectCaseSection item={item} key={item.title} />
              ))}
            </ol>
          </section>

          {project.scope && (
            <section className="detail-section" aria-labelledby="scope-title">
              <h2 id="scope-title" className="detail-heading">
                주요 개발 범위
              </h2>
              <ul className="grid gap-4">
                {project.scope.map(({ area, customer, admin }) => (
                  <li
                    className="grid gap-1 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-4"
                    key={area}
                  >
                    <h3 className="text-sm leading-6 font-semibold">{area}</h3>
                    <dl className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                      {customer && (
                        <>
                          <dt className="font-medium">고객 웹</dt>
                          <dd>{customer}</dd>
                        </>
                      )}
                      {admin && (
                        <>
                          <dt className="font-medium">관리자</dt>
                          <dd>{admin}</dd>
                        </>
                      )}
                    </dl>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.workflows?.map((flow) => (
            <CaseFlow key={flow.title} flow={flow} />
          ))}

          {project.links && (
            <section className="detail-section" aria-labelledby="links-title">
              <h2 id="links-title" className="detail-heading">
                관련 링크
              </h2>
              <ul className="flex flex-wrap gap-3">
                {project.links.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      className="inline-block px-1 py-0.5 text-sm leading-6 font-medium wrap-anywhere underline decoration-zinc-500/60 underline-offset-4"
                      href={href.startsWith('/') ? assetPath(href) : href}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </main>
  )
}
