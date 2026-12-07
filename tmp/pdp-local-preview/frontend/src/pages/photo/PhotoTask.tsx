import { useState, useMemo, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { DateTime, Settings, Interval } from 'luxon'

import 'react-big-calendar/lib/css/react-big-calendar.css'
import { Button, InputGroup, Row, Col } from 'react-bootstrap'

import { getMyData } from '@/util/querys'
import { getHoliday } from '@/util/querys'

import axios from '@/store/axios'
import { uiStore } from '@/store/ui'
import { codeConverter } from '@/util/converter'

import Modal from '@/components/photo/Modal'
import Loading from '@/components/Loading'

import './PhotoTask.css'

import type { PhotoTaskData, PhotoRemarkData } from '@/types/Datas'
import type { AxiosError } from '@/types/Axios'

Settings.defaultLocale = 'ko'
export default function Task() {
  const { enums } = uiStore()
  const [month, setMonth] = useState(DateTime.local().startOf('day'))
  const weekText = ['일', '월', '화', '수', '목', '금', '토']

  const photo = useQuery<Array<PhotoTaskData>, AxiosError>({
    queryKey: ['photoTaskData'],
    queryFn: async () => {
      const { data } = await axios.get(
        `/v1/photo-work?startDate=${month.startOf('month').toFormat('yyyy-LL-dd')}&endDate=${month.endOf('month').toFormat('yyyy-LL-dd')}`,
      )
      return data.response
    },
    retry: 1,
    refetchOnWindowFocus: true,
  })

  const remark = useQuery<Array<PhotoRemarkData>, AxiosError>({
    queryKey: ['photoRemarkData'],
    queryFn: async () => {
      const { data } = await axios.get(
        `/v1/photo-personal-schedule?startDate=${month.startOf('month').toFormat('yyyy-LL-dd')}&endDate=${month.endOf('month').toFormat('yyyy-LL-dd')}`,
      )
      return data.response
    },
    retry: 1,
    refetchOnWindowFocus: true,
  })

  const error = useMemo(
    () => photo.error || remark.error,
    [photo.error, remark.error],
  )
  const isPending = useMemo(
    () => photo.isPending || remark.isPending,
    [photo.isPending, remark.isPending],
  )
  const errorMessage = useMemo(
    () =>
      photo.error?.response?.data?.error.message ||
      remark.error?.response?.data?.error.message,
    [photo.error, remark.error],
  )

  useEffect(() => {
    photo.refetch()
    remark.refetch()
  }, [month])

  const photoData = useMemo(
    () => (photo.data ? codeConverter(photo.data, enums) : []),
    [photo.data],
  )

  const remarkData = useMemo(
    () =>
      remark.data
        ? codeConverter(
            remark.data.map((x) => ({ ...x, color_type: x.colorType })),
            enums,
          )
        : [],
    [remark.data],
  )

  // 사용이 허용될 팀만 제한
  const team = ['PACKAGE', 'PHOTO', 'SYSTEM']
  const myData = getMyData()

  const validTeam = useMemo(() => {
    return myData.data && team.includes(myData.data.teamType)
  }, [myData.data])

  const holidays = getHoliday({
    startDate: month.startOf('month').toFormat('yyyy-LL-dd'),
    endDate: month.endOf('month').toFormat('yyyy-LL-dd'),
  })

  useEffect(() => {
    holidays.refetch()
  }, [month])

  const calendarDate = useMemo(() => {
    // Interval로 날짜 범위를 산정하고 해당 일에 시작하는 날짜를 배열로 만듬
    const start = month.startOf('month')
    const end = month.endOf('month')

    const now = DateTime.local()

    const result = Interval.fromDateTimes(start, end)
      .splitBy({ day: 1 })
      .map((x) => x.start)
      .map((x) => ({
        dateTime: x,
        date: x.toFormat('dd'),
        idx: x.localWeekday - 1,
        type: 'now',
        diff: x.startOf('day').diff(now.startOf('day'), 'days').days,
        isHoliday:
          x.localWeekday === 1 || x.localWeekday === 7
            ? false
            : holidays.data?.includes(x.toFormat('yyyy-LL-dd')),
      }))

    // 첫 번째 날짜가 월요일이 될 때까지 앞부분에 날짜 추가
    const prev = Array.from(
      { length: (result[0].dateTime.localWeekday - 1) % 7 },
      (_, i) => start.minus({ days: i + 1 }),
    )
      .reverse()
      .map((x) => ({
        dateTime: x,
        date: x.toFormat('dd'),
        idx: x.localWeekday - 1,
        type: 'prev',
        diff: x.startOf('day').diff(now.startOf('day'), 'days').days,
      }))

    const output = [...prev, ...result].map((x) => {
      const findPhoto = photoData.filter(
        (y) => y.workDate === x.dateTime.toFormat('yyyy-LL-dd'),
      )

      const findRemark = remarkData.filter(
        (y) => y.date === x.dateTime.toFormat('yyyy-LL-dd'),
      )

      return {
        ...x,
        photo: findPhoto,
        remark: findRemark,
      }
    })

    return output
  }, [month, photoData, remarkData, holidays.data])

  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState<'photo' | 'remarks'>('photo')
  const [detailId, setDetailId] = useState<number | undefined>(undefined)
  const [isNew, setIsNew] = useState(false)

  function openPhotoModal({ id = undefined }: { id?: number } = {}) {
    if (validTeam) {
      // 모달열기
      if (id) {
        // 데이터가 전달되면 수정으로 간주
        setIsNew(false)
        setDetailId(id)
      } else {
        setIsNew(true)
      }
      setModalType('photo')
      setShowModal(true)
    }
  }

  function openRemarksModal({ id = undefined }: { id?: number } = {}) {
    if (validTeam) {
      if (id) {
        // 데이터가 전달되면 수정으로 간주
        setIsNew(false)
        setDetailId(id)
      } else {
        setIsNew(true)
      }
      setModalType('remarks')
      setShowModal(true)
    }
  }

  function closePopup({ refresh }) {
    // 모달닫기
    setDetailId(undefined)
    if (refresh) {
      remark.refetch()
      photo.refetch()
    }
    setShowModal(false)
  }

  function moveIndex(
    { id, index, type }: { id: number; index: number; type: 'up' | 'down' },
    event: React.MouseEvent<SVGElement, MouseEvent>,
  ) {
    if (validTeam) {
      event.stopPropagation()
      const targetArray = calendarDate[index].photo
      const target = targetArray.find((x) => x.id === id)
      if (!target) return

      const targetIndex = targetArray.indexOf(target)
      if (type === 'up' && targetIndex === 0) return
      if (type === 'down' && targetIndex === targetArray.length - 1) return

      const diffIndex = type === 'up' ? targetIndex - 1 : targetIndex + 1

      ;[targetArray[diffIndex], targetArray[targetIndex]] = [
        targetArray[targetIndex],
        targetArray[diffIndex],
      ]

      axios
        .put('/v1/photo-work/sorts', {
          list: targetArray.map((x, i) => ({ id: x.id, sort: i + 1 })),
        })
        .then(() => {
          photo.refetch()
        })
        .catch(() => {
          alert('순서를 변경하는데 실패하였습니다!')
        })
    }
  }

  return (
    <div>
      {isPending ? (
        <Loading />
      ) : error ? (
        <div>{errorMessage}</div>
      ) : (
        <>
          <div className="photo-calendar bg-white">
            <div className="photo-calendar-header">
              <Row className="p-2">
                <Col>
                  <InputGroup>
                    <Button
                      variant="outline-secondary"
                      onClick={() =>
                        setMonth(month.minus({ month: 1 }).startOf('day'))
                      }
                    >
                      Prev
                    </Button>
                    <InputGroup.Text className="justify-content-center">
                      {month.toFormat('yyyy-LL')}
                    </InputGroup.Text>
                    <Button
                      variant="outline-secondary"
                      onClick={() =>
                        setMonth(month.plus({ month: 1 }).startOf('day'))
                      }
                    >
                      Next
                    </Button>
                  </InputGroup>
                </Col>
                {validTeam ? (
                  <Col className="d-flex gap-1 justify-content-end  ">
                    <Button
                      variant="success"
                      type="button"
                      onClick={() => openRemarksModal()}
                    >
                      비고등록
                    </Button>
                    <Button type="button" onClick={() => openPhotoModal()}>
                      신규등록
                    </Button>
                  </Col>
                ) : null}
              </Row>
            </div>
            <div className="photo-calendar-body">
              {calendarDate.map((x, i) => (
                <article
                  className={`photo-calendar-date-${x.type} photo-calendar-date-${x.diff < 0 ? 'before' : x.diff == 0 ? 'today' : ''}`}
                  key={i}
                  onClick={() => {
                    if (
                      x.photo.length < 1 &&
                      !x.isHoliday &&
                      x.remark.length < 1
                    ) {
                      openPhotoModal()
                    }
                  }}
                >
                  {x.type == 'now' && (
                    <h3>
                      {x.date} {weekText[x.idx]}
                    </h3>
                  )}

                  {x.photo && x.photo.length > 0 && (
                    <>
                      {x.photo.map((y, j) => (
                        <div
                          key={j}
                          className={`photo-calendar-type-${y.color_type}`}
                          onClick={() => openPhotoModal({ id: y.id })}
                        >
                          <h2>{y.title}</h2>
                          <p>{y.content}</p>
                          {y.channelType && <p>({y.channelType})</p>}
                          {y.designerId &&
                            (y.designerId == 1 ? (
                              <p>담당디자이너: 미정</p>
                            ) : (
                              <p>담당디자이너: {y.designerName}</p>
                            ))}
                          {y.assignees.length > 0 && (
                            <p>담당자 : {y.assignees.join(',')}</p>
                          )}
                          <div className="photo-calendar-controller">
                            {j != 0 && (
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 16 16"
                                onClick={(e) =>
                                  moveIndex(
                                    { id: y.id, index: i, type: 'up' },
                                    e,
                                  )
                                }
                              >
                                <path d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z" />
                              </svg>
                            )}
                            {j != x.photo.length - 1 && (
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 16 16"
                                onClick={(e) =>
                                  moveIndex(
                                    { id: y.id, index: i, type: 'down' },
                                    e,
                                  )
                                }
                              >
                                <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
                              </svg>
                            )}
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {x.isHoliday && (
                    <div className="photo-calendar-type-EMERGENCY">
                      <h2>공휴일</h2>
                    </div>
                  )}
                  {x.remark && x.remark.length > 0 && (
                    <>
                      {x.remark.map((y, j) => (
                        <div
                          key={j}
                          className={`photo-calendar-type-${y.color_type}`}
                          onClick={() => openRemarksModal({ id: y.id })}
                        >
                          <h2>{y.title}</h2>
                          <p>{y.content}</p>
                          <p>
                            {y.adminName} - {y.colorType}
                          </p>
                        </div>
                      ))}
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>

          <Modal
            showModal={showModal}
            detailId={detailId}
            modalType={modalType}
            isNew={isNew}
            closeModal={closePopup}
          />
        </>
      )}
    </div>
  )
}
