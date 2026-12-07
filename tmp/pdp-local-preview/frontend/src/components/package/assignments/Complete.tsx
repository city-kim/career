import { Table, Form } from 'react-bootstrap'
import { useRef, useMemo, useEffect, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'
import { headerGenerator } from '@/util/converter'
import axios from '@/store/axios'
import { uiStore } from '@/store/ui'
import { codeConverter } from '@/util/converter'
import {
  getCategoryAll,
  getAssignmentsCompleteData,
  getAdminList,
} from '@/util/querys'
import Pagination from '@/components/Pagination'
import Loading from '@/components/Loading'

export default function User() {
  const { enums } = uiStore()
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const queryObject = useRef({
    page: queryParams.get('page') || '1',
    adminId: queryParams.get('adminId') || '',
    projectName: queryParams.get('projectName') || '',
    packageStatusType: queryParams.get('packageStatusType') || 'END',
  })

  const [adminFilter, setadminFilter] = useState('')
  const [projectName, setProjectName] = useState('')
  const adminList = getAdminList('PACKAGE')

  // 필터링에 맞춰 헤더를 생성한다
  const header = headerGenerator(
    [
      'name',
      'mainName',
      'subCategoryName',
      'channelType',
      'responsible',
      'department',
      'adminName',
    ],
    'assignments',
  )

  // 패키지 업무분장 데이터를 가져옴
  const taskData = getAssignmentsCompleteData(queryObject.current)

  useEffect(() => {
    queryObject.current.page = queryParams.get('page') || '1'
    taskData.refetch()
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
    return taskData.data
      ? codeConverter(
          structuredClone(
            taskData.data.content.map((x) => ({
              ...x,
              package_status_type: x.packageStatusType,
            })),
          ),
          enums,
        )
      : taskData.data
  }, [taskData.data])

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
    onSettled: () => taskData.refetch(),
  })

  return (
    <div>
      <div className="d-flex justify-content-end">
        <div className="d-flex gap-2 col-2">
          <input
            className="form-control"
            type="text"
            value={projectName}
            placeholder="프로젝트명"
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={(e) => {
              setProjectName(e.target.value)
              queryObject.current.projectName = projectName
              queryObject.current.page = '1'
              taskData.refetch()
            }}
          />
          <select
            className="form-select"
            value={adminFilter}
            onChange={(e) => {
              queryObject.current.adminId = e.target.value
              queryObject.current.page = '1'
              setadminFilter(e.target.value)
              taskData.refetch()
            }}
          >
            <option value="">전체</option>
            {adminList.data &&
              adminList.data.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
          </select>
        </div>
      </div>
      {taskData.isPending || !taskData.data ? (
        <Loading />
      ) : taskData.error ? (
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
                  <th className="text-center">완료</th>
                </tr>
              </thead>
              {tableData.length > 0 ? (
                <tbody>
                  {tableData.map((task) => (
                    <tr
                      className={
                        task.packageStatusType == 'END'
                          ? 'text-decoration-line-through '
                          : ''
                      }
                      key={`task_id_${task.id}`}
                    >
                      <td>
                        [{task.projectName}] {task.name}
                        <small className="ps-2 text-black-50">
                          인입일자: {task.kickOffStartDate}
                        </small>
                      </td>
                      <td>{getCategoryData(task.subCategoryId)?.mainName}</td>
                      <td>{getCategoryData(task.subCategoryId)?.name}</td>
                      <td>{task.channelType}</td>
                      <td>{task.responsible}</td>
                      <td>{task.department}</td>
                      <td>{task.adminName}</td>
                      <td className="text-center">
                        <Form.Check
                          type="checkbox"
                          checked={
                            task.package_status_type == 'END' ? true : false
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
              totalItems={taskData.data.totalPages}
              page={queryObject.current.page}
            />
          </>
        )
      )}
    </div>
  )
}
