import { Modal, Form, Button } from 'react-bootstrap'
import { useEffect, useMemo, useState } from 'react'
import { labelGenerator, codePrinter } from '@/util/converter'
import { uiStore } from '@/store/ui'

import axios from '@/store/axios'

interface InformationProps {
  showModal: boolean
  data: any
  closeInfomation: ({ refresh }) => void
}

export default function Information({
  showModal,
  data,
  closeInfomation,
}: InformationProps) {
  const { enums } = uiStore()

  const [textarea, setTextarea] = useState('')

  const result = Object.entries(data).map(([key, value]) => {
    return { key, value, label: '' } as any
  })

  useMemo(
    () =>
      labelGenerator({
        data: result,
        target: 'assignments',
      }),
    [data],
  )

  useEffect(() => {
    setTextarea(data.memo || '')
  }, [data])

  async function submitData() {
    await axios({
      method: 'put',
      url: `/v1/project/memo/${data.id}`,
      data: {
        memo: textarea,
      },
    })
      .then(() => closeInfomation({ refresh: true }))
      .catch((err) => console.log(err))
  }

  return (
    <Modal
      scrollable={true}
      show={showModal}
      onHide={() => closeInfomation({ refresh: false })}
    >
      <Modal.Header closeButton>
        <Modal.Title>상세보기</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {showModal && (
          <section>
            <h5 className="fw-bold">제품명</h5>
            <p>{data.name}</p>
            <h5 className="fw-bold">담당부서</h5>
            <p>{data.department}</p>
            <h5 className="fw-bold">구분</h5>
            <p>{codePrinter('divisionType', data.divisionType, enums)}</p>

            <Form.Group>
              <h5 className="fw-bold">메모</h5>
              <Form.Control
                as="textarea"
                rows={3}
                value={textarea}
                onChange={(e) => setTextarea(e.target.value)}
              />
            </Form.Group>
            <fieldset className="mt-1 text-end ">
              <Button onClick={() => submitData()}>완료</Button>
            </fieldset>
          </section>
        )}
      </Modal.Body>
    </Modal>
  )
}
