import { Modal, Button } from 'react-bootstrap'
import { useState, useRef, useMemo, useEffect } from 'react'

import { uiStore } from '@/store/ui'
import { formStore } from '@/store/form'

import FormBuilder from '@/components/FormBuilder'
import axios from '@/store/axios'

import { getMyData, getCategoryAll } from '@/util/querys'
import { labelGenerator } from '@/util/converter'

import type { FormData } from '@/types/FormBuilder'
import type { AssignmentsData, urlQuery } from '@/types/Datas'

interface NewModalProps {
  showModal: boolean
  closeModal: (props: { refresh: boolean }) => void
  modalData?: AssignmentsData
  isNew: boolean
  query: urlQuery
}

export default function NewModal({
  showModal,
  closeModal,
  modalData,
  isNew,
}: NewModalProps) {
  const { enums } = uiStore()
  const { Assignments } = formStore()

  const formRef = useRef<HTMLFormElement | null>(null)
  const user = getMyData()

  // 카테고리 데이터를 가져옴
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
        data: Assignments,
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
          x.value = modalData[x.key]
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

  async function assignProject(id: number) {
    await axios({
      method: 'post',
      url: '/v1/project-package-admin',
      data: {
        projectId: id,
        packageStatusType: 'PROCEEDING',
      },
    })
    closeModal({ refresh: true })
  }

  async function removeProject() {
    if (confirm('삭제 하시겠습니까?')) {
      await axios({
        method: 'delete',
        url: '/v1/project/' + modalData?.id,
      })
      closeModal({ refresh: true })
    }
  }

  async function copyProject() {
    await axios({
      method: 'post',
      url: '/v1/project/copy',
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
        <Modal.Title>프로젝트 {isNew ? '등록' : '수정'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormBuilder
          ref={formRef}
          formData={formData}
          smRowCount={2}
          rowCount={4}
          url="/v1/project"
          method={isNew ? 'post' : 'put'}
          queryKey="id"
          submitParent={() => closeModal({ refresh: true })}
        ></FormBuilder>
      </Modal.Body>
      {
          user.data?.positionType !== 'OWNER' && <Modal.Footer
              className={`d-flex gap-1 ${!isNew && 'justify-content-between'}`}
          >
            {!isNew && (
                <fieldset className="d-flex gap-1">
                  <Button variant="danger" onClick={() => removeProject()}>
                    삭제
                  </Button>
                  <Button onClick={() => copyProject()}>복사</Button>
                </fieldset>
            )}
            <fieldset className="d-flex gap-1">
              {!isNew &&
                  showModal &&
                  modalData &&
                  !modalData.adminList.find(
                      (x) => x.adminId.toString() == user.data?.id,
                  ) && (
                      <Button
                          variant="primary"
                          onClick={() => assignProject(Number(modalData.id))}
                      >
                        지원하기
                      </Button>
                  )}
              <Button
                  variant="secondary"
                  onClick={() => closeModal({ refresh: false })}
              >
                닫기
              </Button>
              <Button variant="success" onClick={() => submitData()}>
                {isNew ? '등록' : '수정'}완료
              </Button>
            </fieldset>
          </Modal.Footer>
      }
    </Modal>
  )
}
