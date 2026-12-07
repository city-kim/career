import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js/auto'

interface Props {
  data: any
}

export default function KpiChart({ data }: Props) {
  console.log(data)
  const result = data.map((item) => {
    return {
      name: item.adminUser,
      data: item.kpiAdminMainList
        .map((l) =>
          l.kpiAdminSubList.map((s) => ({
            name: `[${l.mainName}] ${s.subName}`,
            number: s.number,
            score: s.adminNumber,
          })),
        )
        .flat(),
    }
  })
  console.log(result)

  const totalChart = useRef<HTMLCanvasElement | null>(null)
  const detailChart = useRef<HTMLCanvasElement | null>(null)
  const pieChart = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const totalCanvas = totalChart.current
    const detailCanvas = detailChart.current
    const pieCanvas = pieChart.current

    if (totalCanvas) {
      const ctx = totalCanvas.getContext('2d')
      if (ctx) {
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: result.map((r) => r.name),
            datasets: [
              {
                label: '건수',
                data: result.map((x) =>
                  x.data.map((y) => y.number).reduce((a, b) => a + b),
                ),
                borderWidth: 1,
              },
              {
                label: '점수',
                data: result.map((x) =>
                  x.data.map((y) => y.score).reduce((a, b) => a + b),
                ),
                borderWidth: 1,
              },
            ],
          },
          options: {},
        })
      }
    }

    let detailData: any = []
    for (let i = 0; i < result[0].data.length; i++) {
      const newItem: any = { label: result[0].data[i].name, data: [] }
      result.forEach((person) => {
        newItem.data.push(person.data[i].number)
      })
      detailData.push(newItem)
    }

    if (detailCanvas) {
      const ctx = detailCanvas.getContext('2d')
      if (ctx) {
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: result.map((r) => r.name),
            datasets: detailData,
          },
          options: {
            scales: {
              x: {
                stacked: true,
              },
              y: {
                stacked: true,
              },
            },
            plugins: {
              legend: {
                display: false,
              },
            },
          },
        })
      }
    }

    let pieData: any = result[0].data.map((x) => ({ name: x.name, number: 0 }))

    for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result[i].data.length; j++) {
        pieData[j].number += result[i].data[j].number
      }
    }

    if (pieCanvas) {
      const ctx = pieCanvas.getContext('2d')
      if (ctx) {
        new Chart(ctx, {
          type: 'pie',
          data: {
            labels: pieData.map((r) => r.name),
            datasets: [
              {
                data: pieData.map((r) => r.number),
                borderWidth: 1,
              },
            ],
          },
          options: {
            scales: {},
            plugins: {
              legend: {
                display: false,
              },
            },
          },
        })
      }
    }
  }, [])

  return (
    <div className="d-flex gap-5">
      <section className="col bg-white">
        <h4 className="text-center">총합</h4>
        <canvas ref={totalChart} width={200} height={200}></canvas>
      </section>
      <section className="col bg-white">
        <h4 className="text-center">항목별 건수</h4>
        <canvas ref={detailChart} width={200} height={200}></canvas>
      </section>
      <section className="col bg-white">
        <h4 className="text-center">전체 항목 건수</h4>
        <canvas ref={pieChart} width={200} height={200}></canvas>
      </section>
    </div>
  )
}
