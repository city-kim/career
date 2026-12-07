import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { uiStore } from '@/store/ui'

import Header from '@/layouts/Header'
import Aside from '@/layouts/Aside'
import Main from '@/layouts/Main'

function Container() {
  const navigate = useNavigate()

  useEffect(() => {
    // 권한이 없을 때 로그인 페이지로 이동
    const handleUnatuorized = () => {
      navigate('/unauthorized')
    }
    window.addEventListener('unauthorized', handleUnatuorized)

    const handleMissingToken = () => {
      navigate('/ssologin')
    }
    window.addEventListener('missing_token', handleMissingToken)

    return () => {
      window.removeEventListener('unauthorized', handleUnatuorized)
      window.removeEventListener('missing_token', handleMissingToken)
    }
  }, [navigate])

  const { getEnums } = uiStore()
  useEffect(() => {
    // 공통으로 사용하는 enum 데이터를 가져오는 zustand
    getEnums()
  }, [])
  return (
    <div>
      <Header />
      <Aside />
      <Main>
        <div className="container-fluid pt-3">
          <Outlet />
        </div>
      </Main>
    </div>
  )
}
export default Container
