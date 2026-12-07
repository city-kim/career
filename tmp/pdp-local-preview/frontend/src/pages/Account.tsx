import { Table, Modal, Button } from 'react-bootstrap'
import { useState, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from '@/store/axios'

import { labelGenerator, headerGenerator } from '@/util/converter'
import { formStore } from '@/store/form'
import FormBuilder from '@/components/FormBuilder'
import Loading from '@/components/Loading'

import type { FormData } from '@/types/FormBuilder'
import type { AccountData } from '@/types/Datas'

export default function Account() {
  const [method, setMethod] = useState('post')
  const { Accounts } = formStore()
  const [modalData, setModalData] = useState<Array<FormData>>([])

  const { isPending, error, data, refetch } = useQuery<Array<AccountData>>({
    queryKey: ['accountData'],
    queryFn: () =>
      axios(`/v1/account`).then(async (res) => {
        const result = await res.data
        return result.response
      }),
    refetchOnWindowFocus: true,
  })

  const header = headerGenerator(
    ['name', 'username', 'password', 'description', 'address'],
    'account',
  )

  const formRef = useRef<HTMLFormElement | null>(null)

  const modalSchema = labelGenerator({
    data: Accounts,
    target: 'account',
  })

  const [showModal, setShowModal] = useState(false)

  function addNewDataModal() {
    // 신규등록 모달세팅
    const result = modalSchema.map((x) => {
      x.value = ''
      return x
    })
    setModalData(result)
    setShowModal(true)
    setMethod('post')
  }

  function modifyDataModal(item) {
    // 정보수정 모달세팅
    const result = modalSchema.map((x) => {
      x.value = item[x.key]
      return x
    })
    setModalData(result)
    setMethod('put')
    setShowModal(true)
  }

  function closeModal({ refresh }) {
    // 모달을 닫아준다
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
        <section className="d-flex mb-2 justify-content-end align-items-center ">
          <Button type="button" onClick={() => addNewDataModal()}>
            신규등록
          </Button>
        </section>
        {isPending || !data ? (
          <Loading />
        ) : error ? (
          <div>에러</div>
        ) : (
          data && (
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
                </tr>
              </thead>
              {data.length > 0 ? (
                <tbody>
                  {data.map((item) => (
                    <tr
                      className="cursor-pointer"
                      key={item.id}
                      onClick={() => modifyDataModal(item)}
                    >
                      <td>{item.name}</td>
                      <td>{item.username}</td>
                      <td>{item.password}</td>
                      <td>{item.description}</td>
                      <td>{item.address}</td>
                    </tr>
                  ))}
                </tbody>
              ) : (
                <tbody>
                  <tr>
                    <td className="text-center" colSpan={header.length}>
                      데이터가 없습니다.
                    </td>
                  </tr>
                </tbody>
              )}
            </Table>
          )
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
            {method == 'post' ? '계정정보등록' : '정보수정'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormBuilder
            ref={formRef}
            formData={modalData}
            rowCount={5}
            url="/v1/account"
            queryKey="id"
            method={method}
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
