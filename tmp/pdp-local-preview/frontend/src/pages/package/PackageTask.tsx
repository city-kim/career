import { useState, useMemo, useEffect, useRef } from 'react'
import { InputGroup, Button } from 'react-bootstrap'
import { useQuery } from '@tanstack/react-query'
import axios from '@/store/axios'

import { DateTime, Interval } from 'luxon'
import './PackageTask.css'

import { getHoliday } from '@/util/querys'

import { codeConverter, codePrinter } from '@/util/converter'

import Loading from '@/components/Loading'
import TaskModal from '@/components/package/TaskModal'
import Status from '@/components/package/Status'

import { uiStore } from '@/store/ui'
import { PackageTaskData } from '@/types/Datas'
import { AxiosError } from '@/types/Axios'

export default function PackageTask() {
  const { enums } = uiStore()
  const cellWidth = 4.167
  const [showModal, setShowModal] = useState(false)
  const [target, setTarget] = useState('work')
  const [isNew, setIsNew] = useState(true)

  // task 정보
  const [taskInfo, setTaskInfo] = useState({})

  // 업무 및 휴가상태값 변경
  const [formData, setFormData] = useState({})

  // task 상태값만 변경하는 모달
  const [status, setStatus] = useState({
    isShow: false,
    data: {},
    infomation: {},
  })

  const bodyContainer = useRef<HTMLDivElement | null>(null)
  const [todayHeight, setTodayHeight] = useState(0)

  const today = DateTime.local()
  const [todayIndex, setTodayIndex] = useState(0)

  const [month, setMonth] = useState(today.startOf('month'))
  const [centerday, setCenterDay] = useState(today.toFormat('yyyy-LL-dd'))

  const dateRanges = useMemo(
    () => ({
      start: month.startOf('month').minus({ days: 15 }),
      end: month.endOf('month').plus({ days: 15 }),
    }),
    [month],
  )

  function changeMonth(target: 'prev' | 'next') {
    if (target === 'prev') {
      setMonth(month.minus({ month: 1 }).startOf('day'))
      setCenterDay(
        DateTime.fromISO(centerday)
          .minus({ month: 1 })
          .set({ days: today.day })
          .toFormat('yyyy-LL-dd'),
      )
    } else {
      setMonth(month.plus({ month: 1 }).startOf('day'))
      setCenterDay(
        DateTime.fromISO(centerday)
          .plus({ month: 1 })
          .set({ days: today.day })
          .toFormat('yyyy-LL-dd'),
      )
    }
  }

  // 공휴일 삭제용
  const holiday = getHoliday({
    startDate: dateRanges.start.toFormat('yyyy-LL-dd'),
    endDate: dateRanges.end.toFormat('yyyy-LL-dd'),
  })

  useEffect(() => {
    holiday.refetch()
  }, [dateRanges])

  const { isPending, error, data, refetch } = useQuery<
    Array<PackageTaskData>,
    AxiosError
  >({
    queryKey: ['packageTastData'],
    queryFn: () =>
      axios(
        `/v1/project-package-admin-work?startDate=${dateRanges.start.toFormat('yyyy-LL-dd')}&endDate=${dateRanges.end.toFormat('yyyy-LL-dd')}`,
      ).then(async (res) => {
        const result = await res.data
        return result.response
      }),
    refetchOnWindowFocus: true,
  })

  const scrollTarget = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    // 스크롤 타겟이 변동되면 스크롤을 가운데로 이동시킨다
    if (scrollTarget.current) {
      scrollTarget.current.scrollIntoView({ inline: 'center' })
    }
  }, [isPending])

  useEffect(() => {
    // 날짜가 변경되면 리페치를 한다
    refetch()
  }, [dateRanges])

  const dayList = useMemo(() => {
    return Interval.fromDateTimes(dateRanges.start, dateRanges.end)
      .splitBy({ day: 1 })
      .filter((date) => {
        const dayOfWeek =
          date.start.localWeekday != '0' && date.start.localWeekday != '7'
        // 주말 제외
        if (dayOfWeek) {
          // 평일만 검사
          if (holiday.data) {
            // 공휴일 데이터가 있는경우
            return !holiday.data.includes(date.start.toFormat('yyyy-LL-dd'))
          }
        }
        return dayOfWeek
      })
      .map((date: Interval) => date.start)
  }, [dateRanges, holiday.data])

  const todayFinder = useMemo(() => {
    return dayList.findIndex(
      (x) => x.toFormat('yyyy-LL-dd') == today.toFormat('yyyy-LL-dd'),
    )
  }, [dayList])

  // 그리드 전용 데이터를 생성함
  const gridData = useMemo(() => {
    if (data && dayList) {
      const result = structuredClone(data)
      return result.map((x) => {
        const vacationList = x.adminVacationList.map((x) => {
          return {
            ...x,
            position_index: dayList.findIndex(
              (f) => f.toFormat('yyyy-LL-dd') == x.startDate,
            ),
          }
        })

        return {
          ...x,
          adminVacationList: codeConverter(
            vacationList.map((v) => {
              if (v) {
                return {
                  ...v,
                  vacation_Type: v.vacationType,
                }
              } else {
                return v
              }
            }),
            enums,
          ),
          adminProjectList: codeConverter(
            x.adminProjectList.map((p) => {
              return {
                ...p,
                isHold: p.adminProjectPakageWokrList.some(
                  (x) => x.workType == 'HOLD',
                ),
                package_status_type: p.packageStatusType,
                adminProjectPakageWokrList: p.adminProjectPakageWokrList.map(
                  (a) => {
                    return {
                      ...a,
                      position_index: dayList.findIndex(
                        (f) => f.toFormat('yyyy-LL-dd') == a.startDate,
                      ),
                      vacation: vacationList.find(
                        (i) => i.startDate == a.startDate,
                      )?.vacationType,
                      isToday: a.startDate == today.toFormat('yyyy-LL-dd'),
                    }
                  },
                ),
              }
            }),
            enums,
          ).sort((a, b) => {
            return b.isHold - a.isHold
          }),
        }
      })
    } else {
      return []
    }
  }, [data])

  // 모달을 닫을때 리페치를 하기위함
  function closeModal({ refresh }) {
    if (refresh) refetch()
    setTaskInfo({})
    setShowModal(false)
  }

  // 상태값 변경모달을 닫아줌
  function closeStatus({ refresh }) {
    setStatus({
      isShow: false,
      data: {},
      infomation: {},
    })
    if (refresh) refetch()
  }

  // 휴가영역 클릭시 이벤트
  function vacationClick(e, adminId) {
    const index = Math.floor(e.nativeEvent.offsetX / 50)
    const startDate = dayList[index].toFormat('yyyy-LL-dd')
    if (e.target.tagName !== 'P') {
      vacationModal({ adminId, startDate })
    }
  }

  // 휴일에 대한 모달을 띄워줌
  function vacationModal({
    adminId,
    vacationId,
    startDate,
  }: {
    adminId: number
    vacationId?: number
    startDate?: string
  }) {
    setTarget('vacation')
    if (vacationId) {
      // vacation값이 있다면 전달받은 값을 찾아서 넣어줌
      const result = data
        ?.find((x) => x.id === adminId)
        ?.adminVacationList.find((v) => v.vacationId === vacationId)
      if (result) setFormData(result)
      setIsNew(false)
    } else {
      // 없다면 신규등록 모달세팅
      const result = {
        adminId: adminId,
        startDate: startDate,
        content: '',
        vacationType: '',
      }
      setFormData(result)
      setIsNew(true)
    }
    setShowModal(true)
  }

  // 스케쥴 클릭시 이벤트
  function schduleClickEvent(e, taskId, adminId) {
    const index = Math.floor(e.nativeEvent.offsetX / 50)
    if (e.target.tagName !== 'P') {
      workModal({
        taskId,
        startDate: dayList[index].toFormat('yyyy-LL-dd'),
        adminId,
      })
    }
  }

  // 업무에 대한 모달을 띄워줌
  function workModal({
    adminId,
    taskId,
    workId,
    startDate,
  }: {
    adminId?: number
    taskId: number
    workId?: number
    workIndex?: number
    startDate?: string
  }) {
    setTarget('work')
    if (data) {
      const admin = data.find((x) => x.id === adminId)
      const task = admin?.adminProjectList.find(
        (x) => x.projectPackageAdminTaskId === taskId,
      )
      const work = task?.adminProjectPakageWokrList.find(
        (x) => x.projectPackageWorkId === workId,
      )
      if (work) {
        // work를 색인해서 넣어줬다면 수정이다
        setFormData({
          ...work,
          projectPackageAdminTaskId: taskId,
          workId,
        })
        setTaskInfo({
          adminName: admin?.adminName,
          project: task?.name,
        })
        setIsNew(false)
      } else {
        // 없다면 신규등록 모달세팅
        const result = {
          projectPackageAdminTaskId: taskId,
          content: '',
          startDate: startDate,
          workType: '',
        }

        setTaskInfo({
          task: `[${task?.name}] ${task?.taskName}`,
        })

        // infomation.task
        setFormData(result)
        setIsNew(true)
      }
      setShowModal(true)
    }
  }

  useEffect(() => {
    setTodayIndex(
      dayList.findIndex(
        (x) => x.toFormat('yyyy-LL-dd') == today.toFormat('yyyy-LL-dd'),
      ) || 0,
    )
  }, [dayList])

  useEffect(() => {
    setTodayHeight(bodyContainer.current?.clientHeight || 0)
  }, [isPending])

  return (
    <>
      {isPending ? (
        <Loading />
      ) : error ? (
        <div>에러</div>
      ) : (
        <div>
          <fieldset className="pb-3">
            <InputGroup className="p-1">
              <Button
                variant="outline-secondary"
                onClick={() => changeMonth('prev')}
              >
                Prev
              </Button>
              <InputGroup.Text className="justify-content-center">
                {month.toFormat('yyyy-LL')}
              </InputGroup.Text>
              <Button
                variant="outline-secondary"
                onClick={() => changeMonth('next')}
              >
                Next
              </Button>
            </InputGroup>
          </fieldset>
          <div className="schedule-list">
            <section className="schedule-list-header">
              <h2>
                <span>프로젝트명</span>
                <strong>진행상황</strong>
              </h2>
              <article>
                {dayList.map((day) => (
                  <p
                    className={`${day.toFormat('yyyy-LL-dd') == today.toFormat('yyyy-LL-dd') ? 'today' : ''}`}
                    key={day.toFormat('LL-dd')}
                    style={{
                      width: `${cellWidth}rem`,
                    }}
                    ref={
                      day.toFormat('yyyy-LL-dd') === centerday
                        ? scrollTarget
                        : null
                    }
                  >
                    {day.toFormat('LL-dd')}
                  </p>
                ))}
              </article>
            </section>
            <div
              className="schedule-list-body position-relative"
              ref={bodyContainer}
            >
              {gridData.map((admin) => (
                <div className="schedule-list-user" key={admin.id}>
                  {/* 유저 이름과 일정만 출력 */}
                  <section className="schedule-list-user-infomation align-items-stretch">
                    <h2>{admin.adminName}</h2>
                    <article
                      className="position-relative"
                      onClick={(e) => vacationClick(e, admin.id)}
                    >
                      {admin.adminVacationList.map(
                        (vacation, i) =>
                          vacation && (
                            <p
                              className={`schedule-list-vacation schedule-list-vacation-${vacation.vacation_Type} `}
                              key={`${admin.id}_v_${i}`}
                              style={{
                                width: `${cellWidth}rem`,
                                left: `${vacation.position_index * cellWidth}rem`,
                              }}
                              onClick={() =>
                                vacationModal({
                                  vacationId: vacation.vacationId,
                                  adminId: admin.id,
                                })
                              }
                            >
                              <span
                                className={`schedule-list-vacation-${vacation.vacation_Type}`}
                                style={{
                                  height: `${admin.adminProjectList.length * 24}px`,
                                }}
                              ></span>
                              {vacation.vacationType}
                            </p>
                          ),
                      )}
                    </article>
                  </section>
                  <div>
                    {
                      // project container
                      admin.adminProjectList.map((task, j) => (
                        // 프로젝트 정보와 일정만 출력
                        <div
                          className={`schedule-list-project ${task.isHold ? 'schedule-list-project-status-HOLD' : ''}`}
                          key={`${admin.id}_p_${j}`}
                        >
                          <section className="schedule-list-project-infomation align-items-stretch">
                            <h2
                              onClick={() =>
                                setStatus({
                                  isShow: true,
                                  data: {
                                    projectId: task.id,
                                    projectPackageAdminTaskId:
                                      task.projectPackageAdminTaskId,
                                    memo: task.memo,
                                    projectMemo: task.projectMemo,
                                  },
                                  infomation: {
                                    adminId: admin.id,
                                    adminName: admin.adminName,
                                    taskName: task.taskName,
                                    project: task.name,
                                  },
                                })
                              }
                            >
                              <span>
                                [{task.name}] {task.taskName}
                              </span>
                              {admin.id != 1 ? (
                                <strong>{task.memo}</strong>
                              ) : (
                                <strong>{task.projectMemo}</strong>
                              )}
                            </h2>
                            <article
                              className="schedule-list-project-status position-relative"
                              onClick={(e) =>
                                schduleClickEvent(
                                  e,
                                  task.projectPackageAdminTaskId,
                                  admin.id,
                                )
                              }
                            >
                              {
                                // 일자별 업무를 작성하기 위함
                                task.adminProjectPakageWokrList.map(
                                  (work, i) =>
                                    work && (
                                      <p
                                        className={`${work.isToday ? 'today' : ''} ${work.vacation ? 'schedule-list-vacation-' + work.vacation : ''} ${work.position_index - todayIndex > 0 ? 'schedule-list-work-after-today' : ''} schedule-list-work-${work.workType} position-absolute z-2`}
                                        style={{
                                          left: `${work.position_index * cellWidth}rem`,
                                        }}
                                        key={`${admin.id}_w_${i}`}
                                        onClick={() => {
                                          // 업무를 클릭하면 모달을 띄워줌
                                          workModal({
                                            adminId: admin.id,
                                            taskId:
                                              task.projectPackageAdminTaskId,
                                            workId: work.projectPackageWorkId,
                                          })
                                          // 모달에 전달할 정보를 세팅
                                          setTaskInfo({
                                            task: `[${task.name}] ${task.taskName}`,
                                          })
                                        }}
                                      >
                                        {work.content ??
                                          codePrinter(
                                            'workType',
                                            work.workType,
                                            enums,
                                          )}
                                      </p>
                                    ),
                                )
                              }
                              {!task.isHold && (
                                <span
                                  className="schedule-list-after-today"
                                  style={{
                                    width: `${(dayList.length - todayIndex) * cellWidth}rem`,
                                    left: `${todayIndex * cellWidth}rem`,
                                  }}
                                ></span>
                              )}
                            </article>
                          </section>
                        </div>
                      ))
                    }
                  </div>
                </div>
              ))}
              {todayFinder > 0 && (
                <div
                  className="today-line"
                  style={{
                    width: `${cellWidth}rem`,
                    height: todayHeight + 'px',
                    left: `${todayIndex * cellWidth + 33.333}rem`,
                  }}
                ></div>
              )}
            </div>
          </div>
        </div>
      )}

      <Status
        showModal={status.isShow}
        data={status.data}
        infomation={status.infomation}
        closeStatus={closeStatus}
      />

      <TaskModal
        showModal={showModal}
        target={target}
        isNew={isNew}
        infomation={taskInfo}
        formData={formData}
        closeModal={closeModal}
      />
    </>
  )
}
