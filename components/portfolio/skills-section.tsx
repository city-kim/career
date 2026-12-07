import { skillGroups } from '@/data/portfolio'
import { SectionHeading } from './shared'
import { TechnologyChips } from './technology-chips'

export function SkillsSection() {
  return (
    <section className="portfolio-section" id="stack">
      <SectionHeading>기술 스택</SectionHeading>
      <dl className="section-list">
        {skillGroups.map(({ group, items }) => (
          <div
            className="grid gap-1.5 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 sm:py-4"
            key={group}
          >
            <dt className="font-medium">{group}</dt>
            <dd>
              <TechnologyChips items={items} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
