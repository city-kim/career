import { Fragment, useEffect, useMemo, useState } from 'react'
import { Form } from 'react-bootstrap'
import { useInView } from 'react-intersection-observer'
import { useInfiniteQuery } from '@tanstack/react-query'

import axios from '@/store/axios'
import { getCategoryAll } from '@/util/querys'

import Modal from 'react-bootstrap/Modal'
import Table from 'react-bootstrap/Table'

interface KpiDetailData {
  onHide: () => void
  category: 'PACKAGE' | 'PHOTO'
  isShow: boolean
  year: string
  name: string
  id?: number
}

function KpiModal({ onHide, category, isShow, year, name, id }: KpiDetailData) {
  const { ref, inView } = useInView()
  const categoryAll = getCategoryAll(category)

  const subcategories = useMemo(
    () =>
      categoryAll.data
        ? categoryAll.data
            .map((x) =>
              x.subCategories.map((y) => {
                return {
                  ...y,
                  name: `[${x.name}] - ${y.name}`,
                }
              }),
            )
            .flat()
        : [],
    [categoryAll.data],
  )
  const [subCategory, setSubCategory] = useState('')

  const { fetchNextPage, hasNextPage, error, data, refetch } = useInfiniteQuery<
    any,
    any,
    any
  >({
    queryKey: [`${category}KpiDetail${id}`],
    queryFn: async ({ pageParam }) => {
      const url =
        category == 'PACKAGE'
          ? `v1/package-kpi/${id}?year=${year}&pageSize=30&page=${pageParam}&subCategoryId=${subCategory}`
          : `/v1/photo-work/kpi/${id}?year=${year}&pageSize=30&page=${pageParam}&subCategoryId=${subCategory}`
      const { data } = await axios.get(url)
      return data.response
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (lastPage.totalElements > (lastPageParam as number)) {
        // 총 페이지보다 현재 카운터가 적으면 다음 페이지를 요청한다
        return (lastPageParam as any) + 1
      }
      return undefined
    },
    enabled: isShow,
  })

  useEffect(() => {
    setSubCategory('')
  }, [isShow])

  useEffect(() => {
    if (isShow) {
      refetch()
    }
  }, [subCategory])

  useEffect(() => {
    if (inView && hasNextPage) fetchNextPage()
  }, [inView])

  return (
    <>
      {id && (
        <>
          {data ? (
            <Modal
              size="lg"
              scrollable={true}
              show={isShow}
              onHide={() => onHide()}
              aria-labelledby="example-modal-sizes-title-lg"
            >
              <Modal.Header closeButton>
                <Modal.Title id="example-modal-sizes-title-lg">
                  {name}
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div className="col-3">
                  <fieldset>
                    <Form.Select
                      onChange={(e) => setSubCategory(e.target.value)}
                    >
                      <option value="">전체</option>
                      {subcategories.map((x) => (
                        <option value={x.id} key={x.id}>
                          {x.name}
                        </option>
                      ))}
                    </Form.Select>
                  </fieldset>
                </div>
                <Table striped bordered hover size="sm">
                  <thead className="sticky-top kpi-table-header">
                    <tr>
                      <th className="bg-pdp-tab-1 text-light text-center">
                        항목
                      </th>
                      <th className="bg-pdp-tab-1 text-light text-center">
                        리스트
                      </th>
                      <th className="bg-pdp-tab-1 text-light text-center">
                        건수
                      </th>
                    </tr>
                  </thead>
                  {data.pages[0].content.length > 0 ? (
                    <tbody>
                      {data.pages.map((group, i) => (
                        <Fragment key={i}>
                          {group.content.map(
                            ({ subCategoryName, name, number }, i) => (
                              <tr key={i}>
                                <td>{subCategoryName}</td>
                                <td>{name}</td>
                                <td>{number}</td>
                              </tr>
                            ),
                          )}
                        </Fragment>
                      ))}
                    </tbody>
                  ) : (
                    <tbody>
                      <tr>
                        <td className="text-center" colSpan={3}>
                          데이터가 없습니다.
                        </td>
                      </tr>
                    </tbody>
                  )}
                </Table>
                <div ref={ref}></div>
              </Modal.Body>
            </Modal>
          ) : error ? (
            <div>에러</div>
          ) : (
            ''
          )}
        </>
      )}
    </>
  )
}

export default KpiModal
