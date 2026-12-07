import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetail } from '@/components/portfolio/project-detail'
import { projectPages } from '@/data/portfolio'
import { assetPath } from '@/lib/asset-path'

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projectPages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projectPages.find((item) => item.slug === slug)
  if (!project) return {}

  const url = assetPath('/projects/' + slug + '/')
  const cover = project.images?.[0]
  const images = cover
    ? [
        {
          url: assetPath(cover.path),
          width: cover.width,
          height: cover.height,
          alt: cover.alt,
        },
      ]
    : [{ url: assetPath('/og.png'), width: 1200, height: 630 }]

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: 'article',
      url,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.summary,
      images,
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projectPages.find((item) => item.slug === slug)
  if (!project) notFound()

  return <ProjectDetail project={project} />
}
