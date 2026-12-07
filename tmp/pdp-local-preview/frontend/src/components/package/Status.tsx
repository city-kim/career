import { useEffect, useRef, useState } from 'react'
import { Modal, Button } from 'react-bootstrap'

import FormBuilder from '@/components/FormBuilder'

import type { FormData } from '@/types/FormBuilder'

interface InformationProps {
  showModal: boolean
  data: any
  infomation: any
  closeStatus: ({ refresh }) => void
}

export default function Information({
  showModal,
  data,
  infomation,
  closeStatus,
}: InformationProps) {
  const formRef = useRef<HTMLFormElement | null>(null)
  const [modalData, setModalData] = useState<Array<FormData>>([])
  const [isAll, setIsAll] = useState(false)

  useEffect(() => {
    if (infomation.adminId == 1) {
      // 프로젝트 아이디가 전달된경우는 모두의프로젝트
      setModalData([
        {
          key: 'projectId',
          value: data.projectId,
          required: true,
          type: 'hidden',
          label: '프로젝트 아이디',
        },
        {
          key: 'memo',
          value: data.projectMemo,
          required: true,
          type: 'textarea',
          label: '특이사항',
        },
      ])
      setIsAll(true)
    } else {
      // 프로젝트 아이디가 없는경우는 그외
      setModalData([
        {
          key: 'id',
          value: data.projectPackageAdminTaskId,
          required: true,
          type: 'hidden',
          label: '프로젝트 아이디',
        },
        {
          key: 'memo',
          value: data.memo,
          required: false,
          type: 'textarea',
          label: '특이사항',
        },
      ])
      setIsAll(false)
    }
  }, [data])

  function submitData() {
    // 전송버튼 트리거
    if (formRef.current) {
      formRef.current.dispatchEvent(
        new Event('submit', { cancelable: true, bubbles: true }),
      )
    }
  }

  return (
    <Modal
      scrollable={true}
      show={showModal}
      onHide={() => closeStatus({ refresh: false })}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {infomation.adminName} - [{infomation.project}]
          <div>{infomation.taskName}</div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormBuilder
          ref={formRef}
          formData={modalData}
          rowCount={2}
          url={
            isAll
              ? `/v1/project/memo/${data.projectId}`
              : `/v1/project-package-admin-task/${data.projectPackageAdminTaskId}/memo`
          }
          method="put"
          submitParent={() => closeStatus({ refresh: true })}
        ></FormBuilder>
      </Modal.Body>
      <Modal.Footer className="d-flex">
        <fieldset className="d-flex gap-1">
          <Button
            variant="secondary"
            onClick={() => closeStatus({ refresh: false })}
          >
            취소
          </Button>
          <Button variant="success" onClick={() => submitData()}>
            수정완료
          </Button>
        </fieldset>
      </Modal.Footer>
    </Modal>
  )
}
