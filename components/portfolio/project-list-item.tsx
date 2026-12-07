import type { Project } from '@/data/project-types'
import { assetPath } from '@/lib/asset-path'

export function ProjectListItem({ project }: { project: Project }) {
  const href = assetPath(`/projects/${project.slug}/`)

  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h4 className="font-heading text-lg leading-snug font-semibold tracking-tight">
          <a
            className="hover:text-zinc-600 dark:hover:text-zinc-300"
            href={href}
          >
            {project.title}
          </a>
        </h4>
      </div>
      <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        <span>{project.period}</span>
        <span>{project.contribution}</span>
        {project.status && <span>{project.status}</span>}
      </p>
      {project.listingDescription ? (
        <p className="mt-1.5 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
          {project.listingDescription}
        </p>
      ) : (
        <>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {project.role}
          </p>
          <p className="mt-1.5 text-sm leading-6 font-medium">
            {project.highlight}
          </p>
        </>
      )}
    </li>
  )
}
