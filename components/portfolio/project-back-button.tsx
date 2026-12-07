'use client'

import { ArrowLeft } from 'lucide-react'
import type { MouseEvent } from 'react'
import { assetPath } from '@/lib/asset-path'

export function ProjectBackButton() {
  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    if (window.history.length <= 1) return

    event.preventDefault()
    window.history.back()
  }

  return (
    <a
      aria-label="뒤로 가기"
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
      href={assetPath('/#featured-projects')}
      onClick={goBack}
      title="뒤로 가기"
    >
      <ArrowLeft size={20} aria-hidden="true" />
    </a>
  )
}
