import { Modal, Button } from 'react-bootstrap'
import { useState, useRef, useMemo, useEffect } from 'react'

import axios from '@/store/axios'
import { uiStore } from '@/store/ui'
import { formStore } from '@/store/form'

import FormBuilder from '@/components/FormBuilder'

import { getCategoryAll } from '@/util/querys'
import { labelGenerator } from '@/util/converter'

import type { FormData } from '@/types/FormBuilder'
import type {
  AssignmentUserData,
  urlQuery,
  AssignmentsTaskType,
} from '@/types/Datas'

interface NewModalProps {
  showModal: boolean
  closeModal: (props: { refresh: boolean }) => void
  modalData?: AssignmentUserData
  target: AssignmentsTaskType
  query: urlQuery
}

export default function NewModal({
  showModal,
  closeModal,
  modalData,
  target,
  // query,
}: NewModalProps) {
  const { enums } = uiStore()
  const { AssignmentUser } = formStore()

  const formRef = useRef<HTMLFormElement | null>(null)

  const category = getCategoryAll('PACKAGE')

  const categoryData = useMemo(
    // 서브카테고리 데이터만 추출하여 사용
    () =>
      category.data
        ? category.data
            .map((x) =>
              x.subCategories.map((s) => ({
                ...s,
                mainName: x.name,
                mainId: x.id,
              })),
            )
            .flat()
        : [],
    [category.data],
  )

  const [formData, setFormData] = useState<Array<FormData>>([])

  const modalSchema = useMemo(
    () =>
      labelGenerator({
        data: AssignmentUser,
        target: 'assignments',
      }).map((x) => {
        if (x.type === 'select' && enums[x.key]) {
          // select 타입일때 옵션을 넣어주기 위함
          const options: Array<{ text: string; value: string }> = []
          for (const [key, value] of Object.entries(enums[x.key].list)) {
            x.options && options.push({ text: value, value: key })
          }
          x.options = options
        }
        if (x.key == 'subCategoryId') {
          x.options = categoryData.map((x) => {
            return { text: `${x.mainName} - ${x.name}`, value: x.id }
          })
        }
        return x
      }),
    [enums, categoryData],
  )

  useEffect(() => {
    if (showModal) {
      const result = structuredClone(modalSchema)
      result.push({
        key: 'id',
        type: 'hidden',
        required: true,
        value: '',
        label: '',
      })
      if (modalData) {
        result.map((x) => {
          if (x.key == 'number') {
            // 건수는 초기화 안한다
            if (!modalData[x.key]) {
              x.value == '1'
            } else {
              x.value = modalData[x.key]
            }
          } else {
            x.value = modalData[x.key]
          }
          return x
        })
      }
      setFormData(result)
    }
  }, [modalData, showModal])

  function submitData() {
    // 전송버튼 트리거
    if (formRef.current) {
      formRef.current.dispatchEvent(
        new Event('submit', { cancelable: true, bubbles: true }),
      )
    }
  }

  async function removeTask() {
    if (confirm('삭제 하시겠습니까?')) {
      await axios({
        method: 'delete',
        url: '/v1/project-package-admin-task/' + modalData?.id,
      })
      closeModal({ refresh: true })
    }
  }

  async function copyTask() {
    await axios({
      method: 'post',
      url: '/v1/project-package-admin-task/copy',
      data: [modalData?.id],
    })
    closeModal({ refresh: true })
  }

  return (
    <Modal
      size="xl"
      scrollable={true}
      show={showModal}
      backdrop="static"
      onHide={() => closeModal({ refresh: false })}
    >
      <Modal.Header closeButton>
        <Modal.Title>업무등록</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormBuilder
          ref={formRef}
          formData={formData}
          smRowCount={2}
          rowCount={4}
          url={
            target == 'new_project'
              ? '/v1/project/task'
              : '/v1/project-package-admin-task'
          }
          method={target == 'modify_task' ? 'put' : 'post'}
          queryKey={target == 'modify_task' ? 'id' : undefined}
          submitParent={() => closeModal({ refresh: true })}
        ></FormBuilder>
      </Modal.Body>
      <Modal.Footer
        className={`d-flex gap-1 ${target == 'modify_task' && 'justify-content-between'}`}
      >
        {target == 'modify_task' && (
          <fieldset className="d-flex gap-1">
            <Button variant="danger" onClick={() => removeTask()}>
              삭제
            </Button>
            <Button onClick={() => copyTask()}>복사</Button>
          </fieldset>
        )}
        <fieldset className="d-flex gap-1">
          <Button
            variant="secondary"
            onClick={() => closeModal({ refresh: false })}
          >
            닫기
          </Button>
          <Button variant="success" onClick={() => submitData()}>
            등록
          </Button>
        </fieldset>
      </Modal.Footer>
    </Modal>
  )
}
