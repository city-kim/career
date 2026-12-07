import { uiStore } from '@/store/ui'
import './Main.css'

import Toaster from '@/components/Toaster'

function Main({ children }: { children: React.ReactNode }) {
  const { isAsideOpen } = uiStore()
  return (
    <main className={isAsideOpen ? 'minify' : ''}>
      {children}
      <Toaster />
    </main>
  )
}

export default Main
