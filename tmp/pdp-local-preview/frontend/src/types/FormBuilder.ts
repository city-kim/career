interface FormData {
  key: string
  value: string
  type?: string
  required?: boolean
  label: string
  options?: Array<{ text: string; value: string }>
  col?: number
  parent?: string
}

export type { FormData }
