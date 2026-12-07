import { useMemo, useRef, useState, useEffect } from 'react'
import { Modal, Button, Form, InputGroup } from 'react-bootstrap'
import { useQuery } from '@tanstack/react-query'

import { getAdminList, getCategoryAll } from '@/util/querys'

import axios from '@/store/axios'
import { labelGenerator } from '@/util/converter'
import { uiStore } from '@/store/ui'
import { formStore } from '@/store/form'

import FormBuilder from '@/components/FormBuilder'

import type { PhotoTaskModalData } from '@/types/Datas'

interface DetailModalProps {
  showModal: boolean
  detailId?: number
  isNew: boolean
  modalType: string
  closeModal: ({ refresh }) => void
}

export default function DetailModal({
  showModal,
  detailId,
  isNew,
  modalType,
  closeModal,
}: DetailModalProps) {
  const { Photos, PhotoNotes } = formStore()
  const { enums } = uiStore()
  const [method, setMethod] = useState('post')
  const formRef = useRef<HTMLFormElement | null>(null)

  const adminLsit = getAdminList('PHOTO')
  const designerList = getAdminList('PACKAGE')
  const categoryAll = getCategoryAll('PHOTO')

  const categoryData = useMemo(() => {
    // 카테고리 데이터를 가져옴
    return categoryAll.data
      ? categoryAll.data
          .map((x) => {
            return x.subCategories.map((y) => {
              return {
                ...y,
                name: `[${x.name}] ${y.name}`,
              }
            })
          })
          .flat()
      : []
  }, [categoryAll.data])

  // 상세보기 데이터 가져오는부분
  const detailData = useQuery<PhotoTaskModalData>({
    queryKey: [modalType == 'photo' ? 'photoDetailData' : 'remarkDetailData'],
    queryFn: async () => {
      const url =
        modalType == 'photo' ? 'v1/photo-work/' : '/v1/photo-personal-schedule/'
      const { data } = await axios.get(url + detailId)
      return data.response
    },
    retry: 1,
    enabled: showModal && !isNew,
    refetchOnWindowFocus: true,
  })

  const [selectedData, setSelectedData] = useState<any>({
    subCategoryId: '1',
    adminId: '1',
    number: 0,
  })

  const [taskArray, setTaskArray] = useState<any>([])
  const [removeIds, setRemoveIds] = useState<any>([])

  function pushTaskArray(data) {
    const existingTasks = taskArray.filter((x)=> x.subCategoryId === data.subCategoryId);
    if (existingTasks) {
      if (existingTasks.some((task) => task.adminId === data.adminId)) {
        alert('이미 등록된 작업입니다.')
      } else {
        setTaskArray([...taskArray, data])
      }
    }else {
          setTaskArray([...taskArray, data])
    }
    // if (
    //   taskArray.find((x) => x.subCategoryId == data.subCategoryId) &&
    //   taskArray.find((x) => x.adminId == data.adminId)
    // ) {
    //   alert('이미 등록된 작업입니다.')
    // } else {
    //   setTaskArray([...taskArray, data])
    // }
  }

  function removeTask(index) {
    if (method == 'put') {
      // 수정인 경우 삭제할 데이터를 저장
      if (taskArray[index].id) {
        // 기존에 있던 데이터만 삭제
        setRemoveIds([...removeIds, taskArray[index].id])
      }
    }
    setTaskArray(taskArray.filter((_, i) => i !== index))
  }

  const taskPrinter = useMemo(
    () =>
      taskArray.map((x) => {
        const result = {
          subCategoryId: categoryData.find((s) => x.subCategoryId == s.id)
            ?.name,
          adminId: adminLsit.data?.find((s) => x.adminId == s.id)?.name,
          number: x.number,
        }
        return result
      }),
    [taskArray, categoryData],
  )

  const modalData = useMemo(() => {
    // 모달에 들어갈 데이터를 만듬
    const result = labelGenerator({
      data: structuredClone(modalType == 'photo' ? Photos : PhotoNotes),
      target: 'photo',
    }).map((x) => {
      if (x.type === 'select' && enums[x.key]) {
        // select 타입일때 옵션을 넣어주기 위함
        const options: any = []
        for (const [key, value] of Object.entries<any>(enums[x.key].list)) {
          x.options && options.push({ text: value, value: key })
        }
        x.options = options
      }
      if (modalType == 'remarks') {
        if (x.key == 'adminId' && adminLsit.data) {
          x.options = adminLsit.data.map((x) => {
            return { text: x.name, value: x.id }
          })
        }
      }
      return x
    })

    if (isNew) {
      setTaskArray([])
      setRemoveIds([])
      return result
    }
    return result.map((x) => {
      if (detailData.data) {
        if (detailData.data[x.key]) {
          x.value = detailData.data[x.key]
        }
      }

      if (modalType == 'photo') {
        // 촬영일정 등록인경우
        if (x.key == 'photoWorkId' && detailData.data) {
          x.value = detailData.data.id.toString()
        }

        if (x.key == 'tasks' && x.value) {
          const json = x.value as unknown as Array<any>
          setTaskArray(
            json.map((x) => ({
              subCategoryId: x.subCategoryId,
              adminId: x.adminId,
              number: x.number,
              id: x.id,
            })),
          )
        }
      } else {
        // 비고등록의경우
        if (x.key == 'photoPersonalScheduleId' && detailData.data) {
          x.value = detailData.data.id.toString()
        }
      }
      return x
    })
  }, [enums, detailData.data, showModal])

  const formSchema = useMemo(() => {
    const result = modalData
    const task = result.find((x) => x.key == 'tasks')
    if (task) task.value = JSON.stringify(taskArray)

    const deleteTask = result.find((x) => x.key == 'deleteTaskIds')
    if (deleteTask) deleteTask.value = JSON.stringify(removeIds)

    const designer = result.find((x) => x.key == 'designerId')
    if (designer) {
      // 담당디자이너 리스트를 작성해준다
      designer.options = designerList.data
        ?.map((x) => {
          return { text: x.name, value: x.id }
        })
        .concat([{ text: '미정', value: '1' }])
    }

    return result
  }, [modalData, showModal, taskArray, removeIds, designerList.data])

  useEffect(() => {
    // isNew 값에 따라서 모달의 제목과 전송버튼의 텍스트를 변경
    setMethod(isNew ? 'post' : 'put')
  }, [isNew])

  async function removeItem() {
    // 내용 삭제
    if (confirm('삭제 하시겠습니까?')) {
      const url =
        modalType == 'photo' ? 'v1/photo-work/' : '/v1/photo-personal-schedule/'
      await axios({
        method: 'delete',
        url: url + detailId,
      })

      closeModal({ refresh: true })
    }
  }

  function closePopup({ refresh }) {
    // 모달 닫기
    closeModal({ refresh })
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
      size="xl"
      scrollable={true}
      show={showModal}
      backdrop="static"
      onHide={() => closePopup({ refresh: true })}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {modalType == 'photo' ? '촬영일정' : '비고'} {isNew ? '등록' : '수정'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormBuilder
          ref={formRef}
          formData={formSchema}
          rowCount={2}
          url={
            modalType == 'photo'
              ? '/v1/photo-work'
              : isNew
                ? `/v1/photo-personal-schedule`
                : `/v1/photo-personal-schedule/${detailId}`
          }
          method={method}
          queryKey={
            modalType == 'photo' ? 'photoWorkId' : 'photoPersonalScheduleId'
          }
          submitParent={() => closePopup({ refresh: true })}
        ></FormBuilder>
        {modalType == 'photo' && (
          <div className="mt-3">
            <p>작업</p>
            <div className="col-6">
              <InputGroup>
                <Form.Select
                  onChange={(e) =>
                    setSelectedData({
                      ...selectedData,
                      adminId: e.target.value,
                    })
                  }
                >
                  <option value="">담당자</option>
                  {adminLsit.data?.map((x) => {
                    return (
                      <option value={x.id} key={x.id}>
                        {x.name}
                      </option>
                    )
                  })}
                </Form.Select>
                <Form.Select
                  onChange={(e) =>
                    setSelectedData({
                      ...selectedData,
                      subCategoryId: e.target.value,
                    })
                  }
                >
                  <option value="">작업</option>
                  {categoryData.map((x) => {
                    return (
                      <option value={x.id} key={x.id}>
                        {x.name}({x.score})
                      </option>
                    )
                  })}
                </Form.Select>
                <Form.Control
                  type="number"
                  placeholder="건수를 입력하세요"
                  onChange={(e) =>
                    setSelectedData({ ...selectedData, number: e.target.value })
                  }
                />
                <Button
                  type="button"
                  onClick={() => pushTaskArray(selectedData)}
                >
                  추가
                </Button>
              </InputGroup>
            </div>
            <div className="col-6 ">
              {taskPrinter.map((x, i) => {
                return (
                  <InputGroup key={i}>
                    <Form.Control
                      className="px-3"
                      type="text"
                      value={x.adminId}
                      disabled
                      readOnly
                    />
                    <Form.Control
                      className="px-3"
                      type="text"
                      value={x.subCategoryId}
                      disabled
                      readOnly
                    />
                    <Form.Control
                      className="px-3"
                      type="text"
                      value={`${x.number} 건`}
                      disabled
                      readOnly
                    />
                    <Button
                      variant="danger"
                      type="button"
                      onClick={() => removeTask(i)}
                    >
                      삭제
                    </Button>
                  </InputGroup>
                )
              })}
            </div>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer
        className={`d-flex gap-1 ${!isNew && 'justify-content-between'}`}
      >
        {!isNew && (
          <Button variant="danger" onClick={() => removeItem()}>
            삭제
          </Button>
        )}
        <fieldset className="d-flex gap-1">
          <Button
            variant="secondary"
            onClick={() => closePopup({ refresh: false })}
          >
            취소
          </Button>
          <Button variant="success" onClick={() => submitData()}>
            완료
          </Button>
        </fieldset>
      </Modal.Footer>
    </Modal>
  )
}
