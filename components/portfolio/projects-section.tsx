import {
  additionalProjects,
  experiences,
  featuredProjectCards,
} from '@/data/portfolio'
import { FeaturedProjectCard } from './featured-project-card'
import { ProjectListItem } from './project-list-item'
import { SectionHeading } from './shared'

export function FeaturedProjectsSection() {
  return (
    <section className="portfolio-section" id="featured-projects">
      <SectionHeading>대표 프로젝트</SectionHeading>
      <ul className="grid gap-x-6 gap-y-8 lg:grid-cols-2">
        {featuredProjectCards.map((project) => (
          <FeaturedProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section className="portfolio-section" id="work">
      <div className="scroll-mt-8 sm:scroll-mt-10" id="other-work">
        <SectionHeading>기타 프로젝트</SectionHeading>
      </div>
      <div className="divide-y divide-zinc-300 dark:divide-zinc-700">
        {experiences.map(({ company }) => {
          const companyProjects = additionalProjects.filter(
            (project) => project.company === company,
          )
          if (!companyProjects.length) return null

          return (
            <section
              className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 sm:py-6"
              key={company}
            >
              <h3 className="font-heading text-xl font-semibold">{company}</h3>
              <ul className="divide-y divide-zinc-900/10 dark:divide-white/10">
                {companyProjects.map((project) => (
                  <ProjectListItem key={project.slug} project={project} />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </section>
  )
}
