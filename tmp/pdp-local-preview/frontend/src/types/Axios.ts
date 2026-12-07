interface AxiosError {
  response?: {
    data: {
      error: {
        code: string
        message: string
      }
    }
  }
  message: string
}

interface PageResponse<T> {
  totalPages: number
  totalElements: number
  content: Array<T>
}

export type { PageResponse, AxiosError }
