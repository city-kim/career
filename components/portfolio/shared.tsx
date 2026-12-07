import type { ReactNode } from 'react'

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <header className="mb-5 sm:mb-7">
      <h2 className="font-heading text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
        {children}
      </h2>
    </header>
  )
}
