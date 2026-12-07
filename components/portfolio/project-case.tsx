import { ArrowDown, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type {
  ProjectCase,
  ProjectFlow,
  ProjectImage,
} from '@/data/project-types'
import { assetPath } from '@/lib/asset-path'

function CaseImages({
  images,
  layout,
}: {
  images: ProjectImage[]
  layout?: ProjectCase['imageLayout']
}) {
  return (
    <div
      className={`grid min-w-0 gap-4 ${layout === 'pair' ? 'grid-cols-2 items-start' : ''}`}
    >
      {images.map(({ path, width, height, alt, caption, kind }) => (
        <figure className="min-w-0" key={path}>
          <a
            className="block cursor-zoom-in"
            href={assetPath(path)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${alt}, 원본 이미지 새 탭에서 열기`}
          >
            <Image
              unoptimized
              loading="lazy"
              src={assetPath(path)}
              alt={alt}
              width={width}
              height={height}
              className="mx-auto block h-auto w-auto max-w-full border border-zinc-300 object-contain lg:max-h-[36rem] dark:border-zinc-700"
            />
          </a>
          <figcaption className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {kind && <span className="block font-semibold">{kind}</span>}
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function CaseFlow({ flow }: { flow: ProjectFlow }) {
  const { source } = flow

  return (
    <figure className="mt-5 max-w-4xl border-y border-zinc-200 py-3 dark:border-zinc-700">
      <figcaption className="mb-3 text-sm font-semibold">
        {flow.title}
      </figcaption>
      {source && (
        <div className="flex flex-col items-center">
          <p className="border border-zinc-300 bg-zinc-100 px-4 py-2 text-center text-sm font-semibold dark:border-zinc-600 dark:bg-zinc-800">
            {source}
          </p>
          <ArrowDown
            aria-hidden="true"
            className="my-1.5 text-zinc-500 md:hidden dark:text-zinc-400"
            size={15}
          />
          <span
            aria-hidden="true"
            className="hidden h-4 border-l border-zinc-400 md:block dark:border-zinc-500"
          />
        </div>
      )}
      <div
        className={
          source
            ? 'grid gap-y-3 md:auto-cols-fr md:grid-flow-col md:gap-y-0'
            : 'grid gap-4'
        }
      >
        {flow.rows.map(({ label, steps }) => (
          <div
            className={source ? 'case-flow-branch' : undefined}
            key={label ?? steps[0]}
          >
            {label && (
              <p
                className={
                  source
                    ? 'mb-2 border border-zinc-300 bg-zinc-100 px-2 py-1.5 text-center text-sm font-semibold dark:border-zinc-600 dark:bg-zinc-800'
                    : 'mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400'
                }
              >
                {label}
              </p>
            )}
            <ol
              className={`flex flex-col gap-1.5 ${source ? '' : 'sm:flex-row sm:items-stretch'}`}
            >
              {steps.map((step, index) => (
                <li
                  key={step}
                  className={`flex min-w-0 flex-1 flex-col items-center gap-1.5 ${source ? '' : 'sm:flex-row sm:items-stretch'}`}
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="flex shrink-0 items-center text-zinc-500 dark:text-zinc-400"
                    >
                      {source ? (
                        <ArrowDown size={15} />
                      ) : (
                        <>
                          <ArrowDown size={15} className="sm:hidden" />
                          <ArrowRight size={15} className="hidden sm:block" />
                        </>
                      )}
                    </span>
                  )}
                  <span className="grid w-full place-items-center border border-zinc-200 bg-zinc-50 px-2 py-1.5 text-center text-sm leading-5 dark:border-zinc-700 dark:bg-zinc-800/60">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function ProjectCaseSection({ item }: { item: ProjectCase }) {
  const {
    title,
    problem,
    approach,
    implementation,
    result,
    images,
    imageLayout,
    flows,
  } = item
  const hasImages = Boolean(images?.length)
  const details = [
    { label: '문제', description: problem },
    { label: '설계', description: approach },
    ...(implementation ? [{ label: '구현', description: implementation }] : []),
    { label: '결과', description: result },
  ]

  return (
    <li className="min-w-0 border-t border-zinc-200 pt-5 sm:pt-6 dark:border-zinc-700">
      <h3 className="font-heading text-lg leading-snug font-semibold sm:text-xl">
        {title}
      </h3>
      <div
        className={`mt-3 grid items-start gap-5 ${hasImages ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8' : ''}`}
      >
        <div className="min-w-0">
          <dl className="max-w-3xl space-y-2 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
            {details.map(({ label, description }) => (
              <div
                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 sm:gap-x-3"
                key={label}
              >
                <dt className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {label}
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          {flows?.map((flow) => (
            <CaseFlow key={flow.title} flow={flow} />
          ))}
        </div>
        {images && hasImages && (
          <CaseImages images={images} layout={imageLayout} />
        )}
      </div>
    </li>
  )
}
