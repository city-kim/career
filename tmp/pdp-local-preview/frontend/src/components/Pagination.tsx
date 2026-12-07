import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { CaretRightFill, CaretLeftFill } from 'react-bootstrap-icons'
import { Link } from 'react-router-dom'

interface PaginationProps {
  page: string
  totalItems: number
  currentPage?: number
  pageSize?: number
  maxPages?: number
  updatePage?: (page: number) => void
}
export default function Pagination({
  page,
  totalItems,
  pageSize = 20,
  maxPages = 5,
}: PaginationProps) {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  searchParams.delete('page')

  const searchString = useMemo(
    () => (searchParams.toString() ? '&' + searchParams.toString() : ''),
    [searchParams],
  )

  const { currentPage, totalPages, pages } = useMemo(() => {
    // 총 페이지 수 계산
    let totalPages = Math.ceil(totalItems / pageSize)
    let currentPage = Number(page)

    if (currentPage < 1) {
      // 페이지가 1보다 낮으면 1로 고정
      currentPage = 1
    } else if (currentPage > totalPages) {
      // 페이지가 총 페이지 수보다 높으면 총 페이지 수로 고정
      currentPage = totalPages
    }

    // 시작 및 끝 페이지 계산
    let startPage: number, endPage: number
    if (totalPages <= maxPages) {
      // 총 페이지 수가 maxPages보다 작으면 1부터 총 페이지 수까지 표시
      startPage = 1
      endPage = totalPages
    } else {
      const maxPagesBeforeCurrentPage = Math.floor(maxPages / 2)
      const maxPagesAfterCurrentPage = Math.ceil(maxPages / 2) - 1
      if (currentPage <= maxPagesBeforeCurrentPage) {
        // 현재 페이지가 maxPagesBeforeCurrentPage보다 작으면 1부터 maxPages까지 표시
        startPage = 1
        endPage = maxPages
      } else if (currentPage + maxPagesAfterCurrentPage >= totalPages) {
        // 현재 페이지가 총 페이지 수에서 maxPagesAfterCurrentPage를 뺀 값보다 크면 총 페이지 수에서 maxPages를 뺀 값부터 총 페이지 수까지 표시
        startPage = totalPages - maxPages + 1
        endPage = totalPages
      } else {
        // 현재 페이지가 maxPagesBeforeCurrentPage보다 크고 총 페이지 수에서 maxPagesAfterCurrentPage를 뺀 값보다 작으면 현재 페이지에서 maxPagesBeforeCurrentPage를 뺀 값부터 현재 페이지에서 maxPagesAfterCurrentPage를 더한 값까지 표시
        startPage = currentPage - maxPagesBeforeCurrentPage
        endPage = currentPage + maxPagesAfterCurrentPage
      }
    }

    // 시작 및 끝 인덱스를 기반으로 페이지 번호 계산
    const pages = Array.from(Array(endPage + 1 - startPage).keys()).map(
      (i) => startPage + i,
    )

    return {
      currentPage: currentPage,
      totalPages: totalPages,
      pages: pages,
    }
  }, [totalItems, page])

  return (
    <nav className="d-flex gap-1 align-items-center justify-content-center ">
      {currentPage > 3 && (
        <Link
          className="btn btn-outline-secondary btn-sm"
          to={`${location.pathname}?page=${1}${searchString}`}
        >
          <CaretLeftFill />
        </Link>
      )}
      {pages.map((x) => (
        <Link
          className={`btn btn-outline-secondary btn-sm ${x === currentPage ? 'active' : ''}`}
          to={`${location.pathname}?page=${x}${searchString}`}
          key={x}
        >
          {x}
        </Link>
      ))}
      {totalPages > 5 && totalPages - currentPage > 1 && (
        <Link
          className="btn btn-outline-secondary btn-sm"
          to={`${location.pathname}?page=${totalPages}${searchString}`}
        >
          <CaretRightFill />
        </Link>
      )}
    </nav>
  )
}
