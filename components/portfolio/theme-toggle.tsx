'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const darkTheme = window.localStorage.getItem('portfolio-theme') === 'dark'
    setDark(darkTheme)
    document.documentElement.dataset.theme = darkTheme ? 'dark' : 'light'
  }, [])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
    setDark(!dark)
  }

  return (
    <button
      type="button"
      className="fixed top-4 right-4 z-50 grid size-10 cursor-pointer place-items-center rounded-full border border-zinc-200 bg-white/95 text-zinc-700 shadow-sm hover:bg-zinc-100 sm:top-8 sm:right-8 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
      onClick={toggleTheme}
      aria-label={dark ? '밝은 테마로 전환' : '어두운 테마로 전환'}
    >
      {dark ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  )
}
