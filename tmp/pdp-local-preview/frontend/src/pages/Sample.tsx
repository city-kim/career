import { Table, Modal, Button, Form } from 'react-bootstrap'
import { useState, useRef, useMemo, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router'

import { labelGenerator, headerGenerator } from '@/util/converter'
import { codeConverter } from '@/util/converter'

import { uiStore } from '@/store/ui'
import { formStore } from '@/store/form'
import axios from '@/store/axios'

import Notice from '@/components/sample/Notice'
import FormBuilder from '@/components/FormBuilder'
import Pagination from '@/components/Pagination'
import Loading from '@/components/Loading'

import type { FormData } from '@/types/FormBuilder'
import type { SampleData } from '@/types/Datas'
import type { PageResponse } from '@/types/Axios'

import './Sample.css'

export default function Sample() {
  const { enums } = uiStore()
  const { Samples } = formStore()
  const [method, setMethod] = useState('post')
  const [modalData, setModalData] = useState<Array<FormData>>([])
  const [arrivalStatus, setArrivalStatus] = useState('')

  const location = useLocation()
  const navigate = useNavigate()
  const queryParams = new URLSearchParams(location.search)
  const queryPage = queryParams.get('page')
  const page = useRef(Number(queryPage) || 1)

  const { isPending, error, data, refetch } = useQuery<
    PageResponse<SampleData>
  >({
    queryKey: ['sampleData'],
    queryFn: () =>
      axios(
        `/v1/sample-application?arrivalStatusType=${arrivalStatus}&page=${page.current}`,
      ).then(async (res) => {
        const result = await res.data
        return result.response
      }),
    refetchOnWindowFocus: true,
  })

  useEffect(() => {
    page.current = Number(queryPage) || 1
    refetch()
  }, [location.search])

  useEffect(() => {
    page.current = 1
    // select box 변경시 페이지를 1로 초기화
    navigate(
      {
        pathname: location.pathname,
        search: `?page=${page.current}`,
      },
      { replace: true },
    )
    refetch()
  }, [arrivalStatus])

  const tableData = useMemo(
    () =>
      data
        ? codeConverter(
            structuredClone(
              data.content.map((x) => ({
                ...x,
                arrival_status_type: x.arrivalStatusType,
              })),
            ),
            enums,
          )
        : data,
    [data],
  )

  const header = headerGenerator(
    [
      'applicationDate',
      'productName',
      'productStorageType',
      'productDate',
      'arrivalDate',
      'producerType',
      'arrivalRemark',
      'arrivalStatusType',
    ],
    'sample',
  )

  const formRef = useRef<HTMLFormElement | null>(null)

  const modalSchema = useMemo(
    () =>
      labelGenerator({
        data: Samples,
        target: 'sample',
      }).map((x) => {
        if (x.type === 'select' && enums[x.key]) {
          // select 타입일때 옵션을 넣어주기 위함
          const options: Array<{ text: string; value: string }> = []
          for (const [key, value] of Object.entries(enums[x.key].list)) {
            x.options && options.push({ text: value, value: key })
          }
          x.options = options
        }
        return x
      }),
    [enums, modalData],
  )

  const [showModal, setShowModal] = useState(false)

  function addNewDataModal() {
    // 신규등록 모달세팅
    setModalData(modalSchema)
    setShowModal(true)
    setMethod('post')
  }

  function modifyDataModal(index: number) {
    // 정보수정 모달세팅
    if (data) {
      const item = data.content[index]
      const result = structuredClone(modalSchema).map((x) => {
        if (item[x.key]) x.value = item[x.key]
        return x
      })
      setMethod('put')
      setModalData(result)
    }
    setShowModal(true)
  }

  function closeModal({ refresh }) {
    // 모달을 닫아준다
    setModalData(modalSchema)
    setShowModal(false)
    setMethod('post')
    if (refresh) refetch()
  }

  function submitData() {
    // 전송버튼 트리거
    if (formRef.current) {
      formRef.current.dispatchEvent(
        new Event('submit', { cancelable: true, bubbles: true }),
      )
    }
  }

  function removeItem() {
    // 내용 삭제
    if (confirm('삭제 하시겠습니까?')) {
      setMethod('delete')
      submitData()
    }
  }

  return (
    <div>
      <div>
        <Notice />
        {isPending ? (
          <Loading />
        ) : error ? (
          <div>에러</div>
        ) : (
          <>
            <section className="d-flex my-2 justify-content-between  align-items-center ">
              <Form.Select
                className="w-25"
                onChange={(e) => setArrivalStatus(e.currentTarget.value)}
              >
                <option value="">전체</option>
                {enums.arrivalStatusType &&
                  Object.entries(enums.arrivalStatusType.list).map(
                    ([key, value]) => (
                      <option key={key} value={key}>
                        {value}
                      </option>
                    ),
                  )}
              </Form.Select>
              <Button type="button" onClick={() => addNewDataModal()}>
                신규등록
              </Button>
            </section>
            <Table className="fs-6" bordered>
              <thead>
                <tr>
                  {header.map((item) => (
                    <th
                      className="bg-pdp-tab-1 text-light text-center"
                      key={item.value}
                    >
                      {item.text}
                    </th>
                  ))}
                  <th className="bg-pdp-tab-1 text-light text-center">관리</th>
                </tr>
              </thead>
              <tbody>
                {/* 샘플데이터 */}
                <tr className="table-sample-data">
                  <td>YYYY-MM-DD</td>
                  <td>예시) 임하은_콘스프_100g</td>
                  <td>냉동</td>
                  <td>YYYY-MM-DD</td>
                  <td>YYYY-MM-DD</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                {tableData.length > 0 ? (
                  <>
                    {tableData.map((item, index) => (
                      <tr
                        className={`sample-${item.arrival_status_type}`}
                        key={item.id}
                      >
                        <td>{item.applicationDate}</td>
                        <td>{item.productName}</td>
                        <td>{item.productStorageType}</td>
                        <td>{item.productDate}</td>
                        <td>{item.arrivalDate}</td>
                        <td>{item.producerType}</td>
                        <td>{item.arrivalRemark}</td>
                        <td>{item.arrivalStatusType}</td>
                        <td className="text-center">
                          <Button
                            size="sm"
                            variant="success"
                            type="button"
                            onClick={() => modifyDataModal(index)}
                          >
                            상세
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </>
                ) : (
                  <tr>
                    <td className="text-center" colSpan={header.length + 1}>
                      데이터가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>

            <Pagination
              totalItems={data.totalPages}
              page={page.current.toString()}
            />
          </>
        )}
      </div>

      <Modal
        size="xl"
        scrollable={true}
        show={showModal}
        backdrop="static"
        onHide={() => closeModal({ refresh: false })}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {method == 'post' ? '샘플신청' : '정보수정'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormBuilder
            ref={formRef}
            formData={modalData}
            rowCount={4}
            url="v1/sample-application"
            method={method}
            queryKey="id"
            submitParent={() => closeModal({ refresh: true })}
          ></FormBuilder>
        </Modal.Body>
        <Modal.Footer
          className={`d-flex ${method == 'put' && 'justify-content-between'}`}
        >
          {method == 'put' && (
            <Button variant="danger" onClick={() => removeItem()}>
              삭제
            </Button>
          )}
          <fieldset className="d-flex gap-1">
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              취소
            </Button>
            <Button variant="success" onClick={() => submitData()}>
              {method == 'post' ? '추가' : '수정'}완료
            </Button>
          </fieldset>
        </Modal.Footer>
      </Modal>
    </div>
  )
}
