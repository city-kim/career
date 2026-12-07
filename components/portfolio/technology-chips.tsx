import { Code2, FileSpreadsheet, Move, ShoppingBag } from 'lucide-react'
import { assetPath } from '@/lib/asset-path'

const logos = new Map([
  ['React', 'react'],
  ['Next.js', 'nextdotjs'],
  ['Next.js App Router', 'nextdotjs'],
  ['Vue.js', 'vuedotjs'],
  ['Vue 3', 'vuedotjs'],
  ['TypeScript', 'typescript'],
  ['JavaScript', 'javascript'],
  ['Tailwind CSS', 'tailwindcss'],
  ['shadcn/ui', 'shadcnui'],
  ['TanStack Query', 'reactquery'],
  ['TanStack Virtual', 'tanstack'],
  ['React Native', 'react'],
  ['Expo', 'expo'],
  ['NestJS', 'nestjs'],
  ['Node.js', 'nodedotjs'],
  ['Express', 'express'],
  ['Koa.js', 'koa'],
  ['Prisma', 'prisma'],
  ['PostgreSQL', 'postgresql'],
  ['MySQL', 'mysql'],
  ['MongoDB', 'mongodb'],
  ['Vitest', 'vitest'],
  ['Playwright', 'playwright'],
  ['MSW', 'mockserviceworker'],
  ['Storybook', 'storybook'],
  ['Chromatic', 'chromatic'],
  ['pnpm', 'pnpm'],
  ['pnpm workspace', 'pnpm'],
  ['Turborepo', 'turborepo'],
  ['Docker', 'docker'],
  ['GitHub Actions', 'githubactions'],
  ['GitHub Packages', 'github'],
  ['AWS', 'amazonwebservices'],
  ['Nginx', 'nginx'],
  ['Sentry', 'sentry'],
  ['Claude Code', 'claude'],
  ['Codex', 'codex'],
  ['Webpack', 'webpack'],
  ['Chart.js', 'chartdotjs'],
  ['jQuery', 'jquery'],
  ['PHP', 'php'],
  ['Laravel', 'laravel'],
  ['Laravel Mix', 'laravel'],
  ['Inertia.js', 'inertia'],
  ['Socket.io', 'socketdotio'],
  ['Google OAuth 2.0', 'google'],
  ['Google Charts', 'google'],
  ['HTML', 'html5'],
  ['CSS', 'css'],
  ['Swiper', 'swiper'],
  ['Lighthouse', 'lighthouse'],
])

const fallbackIcons = new Map([
  ['ExcelJS', FileSpreadsheet],
  ['메이크샵', ShoppingBag],
  ['Motion+', Move],
])

export function TechnologyChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" role="list">
      {items.map((name) => {
        const logo = logos.get(name)
        const FallbackIcon = fallbackIcons.get(name) ?? Code2

        return (
          <li
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-zinc-300 bg-white/45 px-2.5 py-1 text-sm leading-5 text-zinc-800 dark:border-zinc-700 dark:bg-white/5 dark:text-zinc-200"
            key={name}
          >
            {logo ? (
              <svg
                aria-hidden="true"
                className="size-4 shrink-0 text-zinc-600 dark:text-zinc-400"
                viewBox="0 0 24 24"
              >
                <use href={assetPath('/technology-logos.svg') + '#' + logo} />
              </svg>
            ) : (
              <FallbackIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-zinc-600 dark:text-zinc-400"
              />
            )}
            {name}
          </li>
        )
      })}
    </ul>
  )
}
