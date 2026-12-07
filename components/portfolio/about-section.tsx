import { experiences } from '@/data/portfolio'
import { SectionHeading } from './shared'

export function AboutSection() {
  return (
    <section className="portfolio-section" id="about">
      <SectionHeading>경력</SectionHeading>
      <ol className="section-list">
        {experiences.map(({ company, period, highlights }) => (
          <li
            className="grid gap-2 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 sm:py-6"
            key={company}
          >
            <div>
              <h3 className="font-heading text-lg font-semibold">{company}</h3>
              <p className="mt-1 text-sm leading-6 text-zinc-600 tabular-nums dark:text-zinc-400">
                {period}
              </p>
            </div>
            <ul className="max-w-[42rem] list-disc space-y-1.5 pl-5 text-base leading-7 text-zinc-700 marker:text-zinc-500 dark:text-zinc-300 dark:marker:text-zinc-400">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
