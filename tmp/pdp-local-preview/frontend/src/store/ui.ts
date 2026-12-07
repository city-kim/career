import { create } from 'zustand'
import axios from '@/store/axios'
type UiStore = {
  isAsideOpen: boolean
  toggleAside: () => void
  enums: {
    [key: string]: {
      list: {
        [key: string]: string
      }
    }
  }
  getEnums: () => void
  toasts: Array<{
    message: string
    id: number
    bg: string
  }>
  toastId: number
  toastWakeUp: (message: string, bg?: string) => void
  removeToast: (index: number) => void
}

const uiStore = create<UiStore>()((set, get) => ({
  isAsideOpen: false,
  toggleAside: () => set((state) => ({ isAsideOpen: !state.isAsideOpen })),
  enums: {},
  getEnums: async () => {
    await axios('/v1/common/enum').then(async (res) => {
      const { data } = res
      set({ enums: { ...data.response } })
    })
  },
  toasts: [],
  toastId: 0,
  toastWakeUp: (message: string, bg?: string) => {
    const result = get().toasts
    result.push({
      message,
      id: get().toastId,
      bg: bg || 'light',
    })
    set({ toastId: get().toastId + 1 })
    set({ toasts: result })
  },
  removeToast: (id: number) => {
    const result = get().toasts.filter((x) => x.id !== id)
    set({ toasts: result })
  },
}))

export { uiStore }
