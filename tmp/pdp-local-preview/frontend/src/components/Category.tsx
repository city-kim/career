import { Table, Button, Modal } from 'react-bootstrap'
import { useState, useRef, useMemo } from 'react'

import FormBuilder from '@/components/FormBuilder'
import Loading from '@/components/Loading'

import { getCategoryAll } from '@/util/querys'

import type { CategoryData, SubCategoryData } from '@/types/Datas'
import type { FormData } from '@/types/FormBuilder'

export default function Category({
  category,
}: {
  category: 'PACKAGE' | 'PHOTO'
}) {
  // 카테고리 데이터를 가져옴
  const { isPending, error, data, refetch } = getCategoryAll(category)

  // formBuilder에서 사용되는 ref
  const formRef = useRef<HTMLFormElement | null>(null)
  // 모달 데이터
  const [modalData, setModalData] = useState<Array<FormData>>([])
  // 모달 상태값
  const [modalState, setModalState] = useState({
    show: false,
    type: 'sub',
  })
  // 신규등록여부
  const [isNew, setIsNew] = useState(true)

  // 메인 카테고리 스키마
  const mainSchema = useMemo(() => {
    const result = [
      {
        key: 'mainScoreCategoryId',
        type: 'hidden',
        required: true,
        value: '',
        label: 'id',
      },
      { key: 'name', type: 'text', required: true, value: '', label: '분류' },
      {
        key: 'teamType',
        type: 'hidden',
        required: true,
        value: category,
        label: '팀 구분',
      },
    ]
    return result
  }, [modalData])

  // 서브 카테고리 스키마
  const subSchema = useMemo(() => {
    const options = data ? data.map((x) => ({ value: x.id, text: x.name })) : []
    const result = [
      {
        key: 'subScoreCategoryId',
        type: 'hidden',
        required: true,
        value: '',
        label: 'id',
      },
      {
        key: 'mainScoreCategoryId',
        type: 'select',
        options: options,
        required: true,
        value: '',
        label: '분류',
      },
      { key: 'name', type: 'text', required: true, value: '', label: '항목' },
      {
        key: 'score',
        type: 'number',
        required: true,
        value: '1',
        label: '점수',
      },
    ]
    return result
  }, [modalData, data])

  // 선택된 값에 따라 모달을 열어줌
  function openModal({
    target,
    type,
    data,
  }: {
    target: 'new' | 'modify'
    type: 'main' | 'sub'
    data?: CategoryData | SubCategoryData
  }) {
    // 신규등록여부
    if (target === 'new') {
      setIsNew(true)
      // main, sub에 따라 스키마를 변경
      if (type === 'main') setModalData(mainSchema)
      else setModalData(subSchema)
    } else {
      // 수정
      setIsNew(false)
      if (data) {
        // 데이터가 있을경우 main, sub에 따라 스키마를 변경
        if (type === 'main') {
          setModalData(
            mainSchema.map((x) => {
              if (x.key === 'mainScoreCategoryId') x.value = data.id
              if (x.key === 'name') x.value = data.name
              if (x.key === 'teamType') x.value = data.teamType
              return x
            }),
          )
        } else {
          setModalData(
            subSchema.map((x) => {
              if (x.key === 'mainScoreCategoryId')
                x.value = data['mainScoreCategoryId']
              if (x.key === 'subScoreCategoryId') x.value = data.id
              if (x.key === 'name') x.value = data.name
              if (x.key === 'score') x.value = data.score
              return x
            }),
          )
        }
      }
    }

    setModalState({ show: true, type: type })
  }

  function closeModal({ refresh }) {
    // 모달을 닫아주고 에러메시지를 초기화
    setModalState({ show: false, type: 'sub' })
    if (refresh) refetch()
  }

  // 데이터 전송에 사용될값
  const [url, setUrl] = useState('')
  const [queryKey, setQueryKey] = useState('')

  // formBuilder에서 submit버튼을 트리거하기 위한 함수
  function submitData() {
    if (isNew) {
      // 신규등록
      if (modalState.type === 'main') setUrl('/v1/category/main')
      else setUrl('/v1/category/sub')
      setQueryKey('')
    } else {
      // 수정
      if (modalState.type === 'main') {
        setUrl(`/v1/category/main`)
        setQueryKey('mainScoreCategoryId')
      } else {
        setUrl(`/v1/category/sub`)
        setQueryKey('subScoreCategoryId')
      }
    }

    if (formRef.current) {
      formRef.current.dispatchEvent(
        new Event('submit', { cancelable: true, bubbles: true }),
      )
    }
  }

  return (
    <div>
      {isPending || !data ? (
        <Loading />
      ) : error ? (
        <div>에러</div>
      ) : (
        <>
          <div className="pb-3 d-flex gap-1 justify-content-end ">
            <Button
              variant="success"
              type="button"
              onClick={() => openModal({ target: 'new', type: 'main' })}
            >
              분류 등록
            </Button>
            <Button
              type="button"
              onClick={() => openModal({ target: 'new', type: 'sub' })}
            >
              항목 등록
            </Button>
          </div>
          <Table bordered>
            <thead>
              <tr>
                <th className="bg-pdp-tab-1 text-light text-center">분류</th>
                <th className="bg-pdp-tab-1 text-light text-center">항목</th>
                <th className="bg-pdp-tab-1 text-light text-center">점수</th>
              </tr>
            </thead>
            {data.length > 0 ? (
              <tbody>
                {data.map((main) => {
                  {
                    return main.subCategories.length < 1 ? (
                      <tr key={main.id}>
                        <td
                          className="cursor-pointer"
                          onClick={() =>
                            openModal({
                              target: 'modify',
                              type: 'main',
                              data: main,
                            })
                          }
                        >
                          {main.name}
                        </td>
                      </tr>
                    ) : (
                      main.subCategories.map((sub, j) => {
                        return (
                          <tr key={sub.id}>
                            {j === 0 && (
                              <td
                                className="cursor-pointer"
                                rowSpan={main.subCategories.length}
                                onClick={() =>
                                  openModal({
                                    target: 'modify',
                                    type: 'main',
                                    data: main,
                                  })
                                }
                              >
                                {main.name}
                              </td>
                            )}
                            <td
                              className="cursor-pointer"
                              onClick={() =>
                                openModal({
                                  target: 'modify',
                                  type: 'sub',
                                  data: {
                                    ...sub,
                                    mainScoreCategoryId: main.id,
                                  },
                                })
                              }
                            >
                              {sub.name}
                            </td>
                            <td
                              className="cursor-pointer"
                              onClick={() =>
                                openModal({
                                  target: 'modify',
                                  type: 'sub',
                                  data: {
                                    ...sub,
                                    mainScoreCategoryId: main.id,
                                  },
                                })
                              }
                            >
                              {sub.score}
                            </td>
                          </tr>
                        )
                      })
                    )
                  }
                })}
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
        </>
      )}

      <Modal
        size="sm"
        scrollable={true}
        show={modalState.show}
        onHide={() => closeModal({ refresh: false })}
      >
        <Modal.Header closeButton>
          <Modal.Title>{isNew ? '신규등록' : '수정'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormBuilder
            ref={formRef}
            formData={modalData}
            rowCount={1}
            url={url}
            queryKey={queryKey}
            method={isNew ? 'post' : 'put'}
            submitParent={() => closeModal({ refresh: true })}
          ></FormBuilder>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-secondary"
            onClick={() => closeModal({ refresh: false })}
          >
            취소
          </button>
          <button
            type="submit"
            className="btn btn-success"
            onClick={() => submitData()}
          >
            {isNew ? '등록' : '수정'}완료
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}
