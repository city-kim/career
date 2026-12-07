import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from '@/store/axios'

import { DateTime } from 'luxon'

import Loading from '@/components/Loading'
import KpiTable from '@/components/KpiTable'
import KpiChart from '@/components/KpiChart'
import KpiModal from '@/components/kpiModal'

import './KpiData.css'

interface KpiDataProps {
  category: 'PACKAGE' | 'PHOTO'
}

function KpiData({ category }: KpiDataProps) {
  const [modalState, setModalState] = useState({
    isShow: false,
    name: '',
    id: undefined,
  })

  const [year, setYear] = useState(DateTime.now().year)

  const [visual, setVisual] = useState('table')

  const { isPending, error, data, refetch } = useQuery<any>({
    queryKey: [`${category}KpiData`],
    queryFn: async () => {
      const url =
        category == 'PACKAGE'
          ? `v1/package-kpi?year=${year}`
          : `/v1/photo-work/kpi?year=${year}`
      const { data } = await axios.get(url)
      return data.response
    },
    refetchOnWindowFocus: true,
  })

  return (
    <div>
      {isPending ? (
        <Loading />
      ) : error ? (
        <div>에러</div>
      ) : (
        <div>
          <div className="d-flex justify-content-between">
            <div className="col-1">
              <div className="input-group">
                <input
                  className="form-control form-control-sm text-center"
                  type="number"
                  min="2023"
                  max="2099"
                  step="1"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  onBlur={() => refetch()}
                />
                <span className="input-group-text">년</span>
              </div>
            </div>
            <div className="col-1 text-end">
              <button
                className="btn btn-primary"
                type="button"
                onClick={() =>
                  visual === 'table' ? setVisual('chart') : setVisual('table')
                }
              >
                {visual === 'table' ? '차트' : '테이블'}
              </button>
            </div>
          </div>
          {visual === 'table' ? (
            <div className="kpi-grid">
              {data.map((item) => (
                <div
                  key={item.adminId}
                  className="cursor-pointer"
                  onClick={() =>
                    setModalState({
                      isShow: true,
                      name: item.adminUser,
                      id: item.adminId,
                    })
                  }
                >
                  <KpiTable data={item} key={item.adminId}></KpiTable>
                </div>
              ))}
            </div>
          ) : (
            <KpiChart data={data} />
          )}
        </div>
      )}
      <KpiModal
        onHide={() =>
          setModalState({
            isShow: false,
            name: '',
            id: undefined,
          })
        }
        category={category}
        isShow={modalState.isShow}
        year={year}
        name={modalState.name}
        id={modalState.id}
      ></KpiModal>
    </div>
  )
}

export default KpiData
