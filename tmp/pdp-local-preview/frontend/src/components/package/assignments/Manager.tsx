import { Table, Button, Form } from 'react-bootstrap'
import { useRef, useMemo, useEffect, Fragment } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { headerGenerator } from '@/util/converter'

import axios from '@/store/axios'

import { uiStore } from '@/store/ui'
import { codeConverter } from '@/util/converter'
import { getCategoryAll, getAssignmentsData } from '@/util/querys'

import Pagination from '@/components/Pagination'
import Loading from '@/components/Loading'

import type { AssignmentsData } from '@/types/Datas'
import type { PageResponse } from '@/types/Axios'

interface ManagerProps {
  dataFilter: string
  modalOpener: (item: AssignmentsData) => void
}

export default function Manager({ dataFilter, modalOpener }: ManagerProps) {
  const { enums } = uiStore()
  const queryClient = useQueryClient()
  const location = useLocation()
  const navigate = useNavigate()
  const queryParams = new URLSearchParams(location.search)
  const queryObject = useRef({
    page: queryParams.get('page') || '1',
    adminId: queryParams.get('adminId') || '',
    completionType: queryParams.get('completionType') || 'FALSE',
  })

  const setCounter = useMemo(() => {
    return (
      dataFilter == '' || dataFilter == 'new' || dataFilter == 'completionType'
    )
  }, [dataFilter])

  // 필터링에 맞춰 헤더를 생성한다
  const header = headerGenerator(
    [
      'name',
      'mainName',
      'subCategoryName',
      'channelType',
      'responsible',
      'department',
      'requiredCount',
      'assignedCount',
    ],
    'assignments',
  )

  // 패키지 업무분장 데이터를 가져옴
  const assignmentsData = getAssignmentsData(queryObject.current)

  useEffect(() => {
    queryObject.current = {
      page: '1',
      adminId: '',
      completionType: '',
    }
    // 전달된 값으로 필터링을 한다
    if (dataFilter) {
      if (dataFilter == 'new') {
        // 신규만
        queryObject.current.completionType = 'FALSE'
      } else if (dataFilter == 'completionType') {
        // 마감만
        queryObject.current.completionType = 'TRUE'
      } else {
        // 관리자별로 필터링
        queryObject.current.adminId = dataFilter
        queryObject.current.completionType = 'FALSE'
      }
    }
    navigate(
      {
        pathname: location.pathname,
        search: new URLSearchParams(queryObject.current).toString(),
      },
      { replace: true },
    )
  }, [dataFilter])

  useEffect(() => {
    queryObject.current.page = queryParams.get('page') || '1'
    assignmentsData.refetch()
  }, [location.search])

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

  // 카테고리 데이터 가져오기
  function getCategoryData(id) {
    return categoryData.find((x) => x.id == id)
  }

  // 테이블 출력 데이터 세팅
  const tableData = useMemo(() => {
    return assignmentsData.data
      ? codeConverter(structuredClone(assignmentsData.data.content), enums)
      : assignmentsData.data
  }, [assignmentsData.data])

  function openModifyModal(index) {
    // 수정 모달 세팅한다
    if (assignmentsData.data) {
      const item = assignmentsData.data.content[index]
      modalOpener(item)
    }
  }

  const completionMutation = useMutation({
    // 마감여부를 변경하는 mutation
    mutationFn: ({ id, checked }: { id: number; checked: boolean }) =>
      axios({
        method: 'put',
        url: `/v1/project/${id}/completionType`,
        data: {
          completionType: checked ? 'TRUE' : 'FALSE',
        },
      }),
    onMutate: async ({ id, checked }) => {
      // refetch를 취소하여 덮어쓰기 방지
      await queryClient.cancelQueries({
        queryKey: ['assignmentsData'],
      })
      const queryData = queryClient.getQueryData(['assignmentsData'])
      if (assignmentsData.data) {
        // 임의로 값을 생성하여 관리자를 추가
        queryClient.setQueryData(
          ['assignmentsData'],
          (old: PageResponse<AssignmentsData>) => {
            const i = old.content.findIndex((x) => x.id == id.toString())
            if (i) {
              old.content[i].completionType = checked ? 'TRUE' : 'FALSE'
            }
            return old
          },
        )
      }
      return { queryData }
    },
    onSettled: () => assignmentsData.refetch(),
  })

  async function removeConfirm({ id }: { id: number }) {
    if (confirm('삭제하시겠습니까?')) {
      await axios({
        method: 'delete',
        url: `/v1/project-package-admin/${id}`,
      })
      assignmentsData.refetch()
    }
  }

  return (
    <div>
      {assignmentsData.isPending || !assignmentsData.data ? (
        <Loading />
      ) : assignmentsData.error ? (
        <div>에러</div>
      ) : (
        tableData && (
          <>
            <Table
              className="assignments-table fs-6"
              size="sm"
              bordered
              striped
            >
              <thead>
                <tr>
                  {header.map((item) => (
                    <th className="text-center" key={item.value}>
                      {item.text}
                    </th>
                  ))}
                  <th className="text-center">관리</th>
                  <th className="text-center">지원마감</th>
                </tr>
              </thead>
              {tableData.length > 0 ? (
                <tbody>
                  {tableData.map((item, index) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{getCategoryData(item.subCategoryId)?.mainName}</td>
                      <td>{getCategoryData(item.subCategoryId)?.name}</td>
                      <td>{item.channelType}</td>
                      <td>{item.responsible}</td>
                      <td>{item.department}</td>
                      {setCounter && (
                        <>
                          <td>{item.requiredCount}</td>
                          <td>
                            {item.adminList.length > 0 && (
                              <div className="d-flex gap-1">
                                {item.adminList.map((x) =>
                                  x.adminId != 1 ? (
                                    <button
                                      key={x.adminId}
                                      className="btn btn-sm btn-secondary"
                                      type="button"
                                      onClick={() =>
                                        removeConfirm({
                                          id: x.adminProjectId,
                                        })
                                      }
                                    >
                                      {x.name}
                                    </button>
                                  ) : (
                                    <Fragment key={x.adminId}>
                                      {x.name}
                                    </Fragment>
                                  ),
                                )}
                              </div>
                            )}
                          </td>
                        </>
                      )}
                      <td className="text-center ">
                        <Button
                          size="sm"
                          type="button"
                          onClick={() => openModifyModal(index)}
                        >
                          상세보기
                        </Button>
                      </td>
                      <td className="text-center">
                        <Form.Check
                          type="checkbox"
                          checked={item.completionType == 'TRUE' ? true : false}
                          onChange={(e) =>
                            completionMutation.mutate({
                              id: item.id,
                              checked: e.target.checked,
                            })
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              ) : (
                <tbody>
                  <tr>
                    <td className="text-center" colSpan={header.length + 1}>
                      데이터가 없습니다.
                    </td>
                  </tr>
                </tbody>
              )}
            </Table>
            <Pagination
              totalItems={assignmentsData.data.totalPages}
              page={queryObject.current.page}
            />
          </>
        )
      )}
    </div>
  )
}
