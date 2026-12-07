import { Modal, Button } from 'react-bootstrap'
import { useState, useRef, useMemo, useEffect } from 'react'

import { labelGenerator } from '@/util/converter'
import { uiStore } from '@/store/ui'
import { formStore } from '@/store/form'

import FormBuilder from '@/components/FormBuilder'

import type { FormData } from '@/types/FormBuilder'

interface TaskModalProps {
  showModal: boolean
  target: string
  isNew: boolean
  infomation?: any
  formData?: {
    [key: string]: string
  }
  closeModal: ({ refresh }: { refresh: boolean }) => void
}

export default function TaskModal({
  showModal,
  target,
  isNew,
  infomation,
  formData,
  closeModal,
}: TaskModalProps) {
  const formRef = useRef<HTMLFormElement | null>(null)
  const { enums } = uiStore()
  const { Works, Vacations } = formStore()

  const [url, setUrl] = useState('v1/sample-application')
  const [method, setMethod] = useState('post')
  const [queryKey, setQueryKey] = useState('')
  const [modalData, setModalData] = useState<Array<FormData>>([])

  const modalSchema = useMemo(
    // 모달의 데이터를 만들어주는 함수
    () =>
      labelGenerator({
        data: target === 'work' ? Works : Vacations,
        target: target,
      }).map((x) => {
        if (
          x.type === 'select' &&
          enums[x.key] &&
          x.options &&
          x.options.length < 1
        ) {
          // select 타입일때 옵션을 넣어주기 위함
          const options: any = []
          for (const [key, value] of Object.entries<any>(enums[x.key].list)) {
            x.options && options.push({ text: value, value: key })
          }
          x.options = options
        }
        return x
      }),
    [enums, formData],
  )

  useEffect(() => {
    // isNew 값에 따라서 모달의 제목과 전송버튼의 텍스트를 변경
    setMethod(isNew ? 'post' : 'put')
    if (formData) {
      // formData가 전달되었다면 해당 값으로 모달을 세팅한다
      const result = structuredClone(modalSchema).map((x) => {
        if (formData[x.key]) x.value = formData[x.key]
        return x
      })
      setModalData(result)
    } else {
      // 그외는 초기화
      setModalData(modalSchema)
    }
  }, [isNew, formData])

  useEffect(() => {
    // target 값에 따라서 url과 queryKey를 변경
    if (target === 'work') {
      setUrl('/v1/project-package-admin-work')
      if (isNew) {
        // 신규인경우 queryKey가 적용 안되게함
        setQueryKey('')
      } else {
        setQueryKey('projectPackageWorkId')
      }
    } else {
      setUrl('/v1/vacation')
      setQueryKey('vacationId')
    }
  }, [target, isNew])

  function removeItem() {
    // 내용 삭제
    if (confirm('삭제 하시겠습니까?')) {
      setMethod('delete')
      submitData()
    }
  }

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
      backdrop="static"
      onHide={() => closeModal({ refresh: false })}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {target === 'work' ? (
            <>{infomation.task}</>
          ) : (
            <>일정 {method == 'post' ? '등록' : '수정'}</>
          )}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormBuilder
          ref={formRef}
          formData={modalData}
          rowCount={1}
          url={url}
          method={method}
          queryKey={queryKey}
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
          <Button
            variant="secondary"
            onClick={() => closeModal({ refresh: false })}
          >
            취소
          </Button>
          <Button variant="success" onClick={() => submitData()}>
            {method == 'post' ? '추가' : '수정'}완료
          </Button>
        </fieldset>
      </Modal.Footer>
    </Modal>
  )
}
