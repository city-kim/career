import { Button } from 'react-bootstrap'
import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  getAdminList,
  getAssignmentsData,
  getAssignmentUserData,
} from '@/util/querys'

import Manager from '@/components/package/assignments/Manager'
import User from '@/components/package/assignments/User'
import Complete from '@/components/package/assignments/Complete'
import NewModal from '@/components/package/assignments/NewModal'
import WorkModal from '@/components/package/assignments/WorkModal'

import type {
  AssignmentsData,
  AssignmentUserData,
  AssignmentsTaskType,
} from '@/types/Datas'
import './Assignments.css'
export default function Assignments() {
  const errorField = useRef<string>('')
  const location = useLocation()
  const navigate = useNavigate()
  const queryParams = new URLSearchParams(location.search)
  const queryObject = useRef({
    page: queryParams.get('page') || '1',
    adminId: queryParams.get('adminId') || '',
    completionType: queryParams.get('completionType') || 'FALSE',
  })

  // 필터링을 위한 상태
  const [dataFilter, setDataFilter] = useState('new')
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
      } else if (dataFilter != 'end') {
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
  }, [location.search])

  // 패키지 업무분장 데이터를 가져옴
  const assignmentsData = getAssignmentsData(queryObject.current)
  const AssignmentUserData = getAssignmentUserData(queryObject.current)

  const adminList = getAdminList('PACKAGE')

  // 프로젝트 등록 및 수정
  const [showNewModal, setShowNewModal] = useState(false)
  const [newModalData, setNewModalData] = useState<AssignmentsData | undefined>(
    undefined,
  )
  const [isNew, setIsNew] = useState(false)

  function openNewModal() {
    setIsNew(true)
    setShowNewModal(true)
  }
  function openModifyNewModal(item: AssignmentsData) {
    // 수정 모달 세팅한다
    setNewModalData(item)
    setIsNew(false)
    setShowNewModal(true)
  }

  // 업무등록 및 수정
  const [showUserModal, setShowUserModal] = useState(false)
  const [userModalData, setUserModalData] = useState<
    AssignmentUserData | undefined
  >(undefined)
  const [userTarget, setUserTarget] =
    useState<AssignmentsTaskType>('new_project')

  function openUserModal() {
    // 신규
    setIsNew(true)
    setUserTarget('new_project')
    setShowUserModal(true)
  }

  function openModifyUserModal({
    // 수정
    data,
    target,
  }: {
    data: AssignmentUserData
    target: AssignmentsTaskType
  }) {
    setIsNew(false)
    // 명칭은 항상 새로입력하게 삭제함
    const result = data
    if (target == 'new_task') result.name = ''
    setUserModalData(result)
    setUserTarget(target)
    setShowUserModal(true)
  }

  function closeModal({ refresh }) {
    // 모달을 닫아준다
    errorField.current = ''
    setNewModalData(undefined)
    setUserModalData(undefined)
    if (showNewModal) {
      if (refresh) assignmentsData.refetch()
      setShowNewModal(false)
    }

    if (showUserModal) {
      if (refresh) AssignmentUserData.refetch()
      setShowUserModal(false)
    }
  }

  return (
    <div>
      <div className="assignments-container">
        <section className="d-flex gap-1 mb-2 justify-content-end align-items-center ">
          {dataFilter != 'new' && dataFilter != 'completionType' && (
            <Button
              variant="success"
              type="button"
              onClick={() => openUserModal()}
            >
              업무등록
            </Button>
          )}
          <Button type="button" onClick={() => openNewModal()}>
            신규등록
          </Button>
        </section>
        <>
          {adminList.data && (
            <ul className="nav nav-tabs justify-content-end ">
              <li>
                <button
                  className={`nav-link ${dataFilter == 'new' ? 'active' : ''}`}
                  onClick={() => setDataFilter('new')}
                >
                  신규
                </button>
              </li>
              {adminList.data.map((x, i) => (
                <li key={i}>
                  <button
                    className={`nav-link ${x.id == dataFilter ? 'active' : ''}`}
                    onClick={() => setDataFilter(x.id)}
                  >
                    {x.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  className={`nav-link ${dataFilter == 'end' ? 'active' : ''}`}
                  onClick={() => setDataFilter('end')}
                >
                  업무 완료
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${dataFilter == 'completionType' ? 'active' : ''}`}
                  onClick={() => setDataFilter('completionType')}
                >
                  마감
                </button>
              </li>
            </ul>
          )}
        </>
        {dataFilter == 'new' || dataFilter == 'completionType' ? (
          // 신규 및 마감일때는 Manager 컴포넌트를 사용
          <Manager
            dataFilter={dataFilter}
            modalOpener={openModifyNewModal}
          ></Manager>
        ) : dataFilter == 'end' ? (
          <Complete />
        ) : (
          <User
            dataFilter={dataFilter}
            modalOpener={openModifyUserModal}
          ></User>
        )}
        <NewModal
          showModal={showNewModal}
          closeModal={closeModal}
          modalData={newModalData}
          isNew={isNew}
          query={queryObject.current}
        ></NewModal>
        <WorkModal
          showModal={showUserModal}
          closeModal={closeModal}
          modalData={userModalData}
          target={userTarget}
          query={queryObject.current}
        ></WorkModal>
      </div>
    </div>
  )
}
