import { NavLink, useLocation, Navigate } from 'react-router-dom'
import { uiStore } from '@/store/ui'
import { getMyData } from '@/util/querys'
import { useMemo, Fragment } from 'react'
import {
  Box2Heart,
  ClipboardData,
  BarChart,
  Diagram3,
  Camera,
  BoxSeam,
  Key,
  Tags,
} from 'react-bootstrap-icons'
import './Aside.css'

function Aside() {
  const { isAsideOpen } = uiStore()
  const myData = getMyData()
  const route = useLocation()

  const team = ['PACKAGE', 'PHOTO']
  const system = ['SYSTEM']
  const item = ['ITEM']

  const menuVisible = useMemo(() => {
    if (myData.data) {
      // 패키지 및 포토팀
      if (team.includes(myData.data.teamType)) {
        return [
          {
            name: 'Package Design',
            children: [
              {
                path: '/package-category',
                icon: <Tags />,
                name: '카테고리관리',
              },
              { path: '/assignments', icon: <Diagram3 />, name: '업무분장' },
              { path: '/package-task', icon: <Box2Heart />, name: '업무관리' },
              { path: '/package-kpi', icon: <ClipboardData />, name: 'KPI' },
            ],
          },
          {
            name: '공통',
            children: [
              { path: '/sample', icon: <BoxSeam />, name: '샘플신청' },
              { path: '/account', icon: <Key />, name: '계정정보' },
            ],
          },
          {
            name: 'Photo',
            children: [
              { path: '/photo-category', icon: <Tags />, name: '카테고리관리' },
              { path: '/photo-task', icon: <Camera />, name: '촬영일정' },
              { path: '/photo-kpi', icon: <BarChart />, name: 'KPI' },
            ],
          },
        ]
      }
      // 시스템 개발팀(KPI와 계정정보 숨김)
      if (system.includes(myData.data.teamType)) {
        return [
          {
            name: 'Package Design',
            children: [
              {
                path: '/package-category',
                icon: <Tags />,
                name: '카테고리관리',
              },
              { path: '/assignments', icon: <Diagram3 />, name: '업무분장' },
              { path: '/package-task', icon: <Box2Heart />, name: '업무관리' },
            ],
          },
          {
            name: '공통',
            children: [
              { path: '/sample', icon: <BoxSeam />, name: '샘플신청' },
            ],
          },
          {
            name: 'Photo',
            children: [
              { path: '/photo-category', icon: <Tags />, name: '카테고리관리' },
              { path: '/photo-task', icon: <Camera />, name: '촬영일정' },
            ],
          },
        ]
      }
      // 상품팀
      if (item.includes(myData.data.teamType)) {
        return [
          {
            name: 'Photo',
            children: [
              { path: '/photo-task', icon: <Camera />, name: '촬영일정' },
            ],
          },
        ]
      }
    }
    return []
  }, [myData])

  if (
    myData.data &&
    item.includes(myData.data.teamType) &&
    route.pathname !== '/photo-task'
  ) {
    return <Navigate to="/photo-task" replace />
  }

  return (
    <aside className={isAsideOpen ? 'minify' : ''}>
      <div className="aside-header">
        <NavLink to="/">
          {isAsideOpen ? (
            <img
              src="https://mdm.jobssystem.co.kr/images/brand/logo_m.jpeg"
              alt="logo"
            />
          ) : (
            <img
              src="https://mdm.jobssystem.co.kr/images/brand/logo.png"
              alt="logo"
            />
          )}
        </NavLink>
      </div>
      <div className="aside-body">
        <ul>
          {menuVisible.map((depth1) => (
            // 제목 출력용
            <Fragment key={depth1.name}>
              <li>
                <span>{depth1.name}</span>
              </li>
              {depth1.children &&
                // 자식이 있다면 링크 출력용
                depth1.children.length > 0 &&
                depth1.children.map((depth2) => (
                  <li key={depth2.name}>
                    <NavLink to={depth2.path}>
                      {depth2.icon}
                      <strong>{depth2.name}</strong>
                    </NavLink>
                  </li>
                ))}
            </Fragment>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default Aside
