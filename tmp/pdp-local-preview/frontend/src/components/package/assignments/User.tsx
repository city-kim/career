import { Table, Button, Form } from 'react-bootstrap'
import { useRef, useMemo, useEffect, Fragment } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { headerGenerator } from '@/util/converter'
import axios from '@/store/axios'
import { uiStore } from '@/store/ui'
import { codeConverter, codePrinter } from '@/util/converter'
import { getCategoryAll, getAssignmentUserData } from '@/util/querys'
import Pagination from '@/components/Pagination'
import Loading from '@/components/Loading'
import type { AssignmentUserData, AssignmentsTaskType } from '@/types/Datas'

interface UserProps {
  dataFilter: string
  modalOpener: ({
    data,
    target,
  }: {
    data: AssignmentUserData
    target: AssignmentsTaskType
  }) => void
}

export default function User({ dataFilter, modalOpener }: UserProps) {
  const { enums } = uiStore()
  const location = useLocation()
  const navigate = useNavigate()
  const queryParams = new URLSearchParams(location.search)
  const queryObject = useRef({
    page: queryParams.get('page') || '1',
    adminId: queryParams.get('adminId') || '',
    packageStatusType: queryParams.get('packageStatusType') || '',
  })

  // 필터링에 맞춰 헤더를 생성한다
  const header = headerGenerator(
    [
      'name',
      'mainName',
      'subCategoryName',
      'channelType',
      'responsible',
      'department',
      'memo',
    ],
    'assignments',
  )

  // 패키지 업무분장 데이터를 가져옴
  const userData = getAssignmentUserData(queryObject.current)

  useEffect(() => {
    queryObject.current = {
      page: '1',
      adminId: '',
      packageStatusType: '',
    }
    // 전달된 값으로 필터링을 한다
    if (dataFilter) {
      if (dataFilter == 'packageStatusType') {
        queryObject.current.packageStatusType = 'END'
      } else {
        queryObject.current.adminId = dataFilter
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
    userData.refetch()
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
  function getCategoryData(id) {
    return categoryData.find((x) => x.id == id)
  }
  const tableData = useMemo(() => {
    return userData.data
      ? codeConverter(
          structuredClone(
            userData.data.content.map((x) => {
              return {
                ...x,
                checkCount: x.taskList?.filter(
                  (x) => x.packageStatusType == 'END',
                ).length,
              }
            }),
          ),
          enums,
        )
      : userData.data
  }, [userData.data])

  function openModifyProjectModal(id: number) {
    // 업무를 신규등록함
    if (userData.data) {
      const item = userData.data.content.find(
        (x) => x.projectPackageAdminId == id,
      )
      if (item) modalOpener({ data: item, target: 'new_task' })
    }
  }

  function openModifyTaskModal(itemId: number, taskId: number) {
    // 업무를 수정함
    if (userData.data) {
      const item = userData.data.content.find(
        (x) => x.projectPackageAdminId == itemId,
      )
      if (item && item.taskList) {
        const task = item.taskList.find((x) => x.id == taskId)
        if (task) modalOpener({ data: task, target: 'modify_task' })
      }
    }
  }

  const completionMutation = useMutation({
    // 완료여부를 토글한다
    mutationFn: ({ id, checked }: { id: number; checked: boolean }) =>
      axios({
        method: 'put',
        url: `/v1/project-package-admin-task/${id}/packageStatusEndType`,
        data: {
          completionType: checked ? 'TRUE' : 'FALSE',
        },
      }),
    onSettled: () => userData.refetch(),
  })

  return (
    <div>
      {userData.isPending || !userData.data ? (
        <Loading />
      ) : userData.error ? (
        <div>에러</div>
      ) : (
        tableData && (
          <>
            <Table className="assignments-table fs-6" size="sm" bordered>
              <thead>
                <tr>
                  {header.map((item) => (
                    <th className="text-center" key={item.value}>
                      {item.text}
                    </th>
                  ))}
                  <th className="text-center">관리</th>
                  <th className="text-center">완료</th>
                </tr>
              </thead>
              {tableData.length > 0 ? (
                <tbody>
                  {tableData.map((item) => (
                    <Fragment key={item.id}>
                      <tr className="assignments-table-user-project">
                        <td>{item.name}</td>
                        <td>{getCategoryData(item.subCategoryId)?.mainName}</td>
                        <td>{getCategoryData(item.subCategoryId)?.name}</td>
                        <td>{item.channelType}</td>
                        <td>{item.responsible}</td>
                        <td>{item.department}</td>
                        <td>{item.memo}</td>
                        <td className="text-center ">
                          <Button
                            size="sm"
                            variant={
                              item.checkCount == item.taskList.length
                                ? 'secondary'
                                : 'success'
                            }
                            type="button"
                            onClick={() =>
                              openModifyProjectModal(item.projectPackageAdminId)
                            }
                          >
                            등록
                          </Button>
                        </td>
                        <td className="bg-light"></td>
                      </tr>
                      {item.taskList.map((task) => (
                        <tr
                          className={`assignments-table-user-task
                            ${
                              task.packageStatusType == 'END'
                                ? 'text-decoration-line-through '
                                : ''
                            }`}
                          key={`task_id_${task.id}`}
                        >
                          <td>{task.name}</td>
                          <td>
                            {getCategoryData(task.subCategoryId)?.mainName}
                          </td>
                          <td>{getCategoryData(task.subCategoryId)?.name}</td>
                          <td>
                            {codePrinter(
                              'channelType',
                              task.channelType,
                              enums,
                            )}
                          </td>
                          <td>{task.responsible}</td>
                          <td>{task.department}</td>
                          <td>{task.memo}</td>
                          <td className="text-center ">
                            <Button
                              size="sm"
                              type="button"
                              onClick={() =>
                                openModifyTaskModal(
                                  item.projectPackageAdminId,
                                  task.id,
                                )
                              }
                            >
                              수정
                            </Button>
                          </td>
                          <td className="text-center">
                            <Form.Check
                              type="checkbox"
                              checked={
                                task.packageStatusType == 'END' ? true : false
                              }
                              onChange={(e) =>
                                completionMutation.mutate({
                                  id: task.id,
                                  checked: e.target.checked,
                                })
                              }
                            />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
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
              totalItems={userData.data.totalPages}
              page={queryObject.current.page}
            />
          </>
        )
      )}
    </div>
  )
}
