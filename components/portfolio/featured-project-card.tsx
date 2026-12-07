import Image from 'next/image'
import type { Project } from '@/data/project-types'
import { assetPath } from '@/lib/asset-path'

export function FeaturedProjectCard({ project }: { project: Project }) {
  const cover = project.images?.[0]
  const titleId = `featured-${project.slug}-title`

  return (
    <li className="grid min-w-0 lg:row-span-5 lg:grid-rows-subgrid lg:gap-y-2">
      <a
        aria-labelledby={titleId}
        className="group grid min-w-0 content-start gap-y-2 lg:row-span-5 lg:grid-rows-subgrid"
        href={assetPath(`/projects/${project.slug}/`)}
      >
        <div className="aspect-video overflow-hidden bg-zinc-200 dark:bg-zinc-800">
          {cover && (
            <Image
              unoptimized
              src={assetPath(cover.path)}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              className="block size-full object-cover object-top"
            />
          )}
        </div>
        <h3
          className="mt-1 font-heading text-xl leading-snug font-semibold tracking-tight underline-offset-4 group-hover:underline group-focus-visible:underline"
          id={titleId}
        >
          {project.title}
        </h3>
        <p className="flex flex-wrap gap-x-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          <span>{project.period}</span>
          <span>{project.contribution}</span>
          {project.status && <span>{project.status}</span>}
        </p>
        <p className="line-clamp-3 self-start text-sm leading-6 text-zinc-700 dark:text-zinc-300">
          {project.summary}
        </p>
        <p className="text-sm leading-6 font-medium">{project.highlight}</p>
      </a>
    </li>
  )
}
