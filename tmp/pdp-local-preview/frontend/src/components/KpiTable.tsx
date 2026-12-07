import { commaInNumbers } from '@/util/converter'
import Table from 'react-bootstrap/Table'
import './KpiTable.css'
interface Props {
  data: any
  // openDetail: (id: number) => void
}

function KpiTable({ data }: Props) {
  // 총 점수를 구한다
  const totalNumber = data.kpiAdminMainList.reduce((acc, cur) => {
    return (
      acc + cur.kpiAdminSubList.reduce((acc, cur) => acc + cur.adminNumber, 0)
    )
  }, 0)

  return (
    <div className="position-relative">
      <Table bordered size="sm">
        <thead>
          <tr>
            <th className="bg-pdp-tab-1 text-white text-end" colSpan={4}>
              건수
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th
              className={`bg-pdp-green text-white align-middle table-user-name fs-5`}
              rowSpan={
                data.kpiAdminMainList.reduce(
                  (acc, cur) => acc + cur.kpiAdminSubList.length,
                  0,
                ) + 1
              }
            >
              {data.adminUser}
            </th>
          </tr>
          {data.kpiAdminMainList.map(({ mainName, kpiAdminSubList }) =>
            kpiAdminSubList.map((sub, i) => {
              if (i === 0) {
                return (
                  <tr
                    key={i}
                    className={kpiAdminSubList.length - 1 === i ? 'last' : ''}
                  >
                    <td rowSpan={kpiAdminSubList.length}>{mainName}</td>
                    <td>{sub.subName}</td>
                    <td className="text-end">{commaInNumbers(sub.number)}</td>
                  </tr>
                )
              }
              return (
                <tr
                  key={i}
                  className={kpiAdminSubList.length - 1 === i ? 'last' : ''}
                >
                  <td>{sub.subName}</td>
                  <td className="text-end">{commaInNumbers(sub.number)}</td>
                </tr>
              )
            }),
          )}
        </tbody>
        <tfoot>
          <tr>
            <th className="bg-pdp-tab-1 text-white text-end" colSpan={4}>
              합계: {commaInNumbers(totalNumber)} 점
            </th>
          </tr>
        </tfoot>
      </Table>
      <div>
        <table></table>
      </div>
    </div>
  )
}

export default KpiTable
