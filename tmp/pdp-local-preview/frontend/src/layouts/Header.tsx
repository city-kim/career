import { uiStore } from '@/store/ui'
import { Button } from 'react-bootstrap'
import { List } from 'react-bootstrap-icons'
import { useNavigate } from 'react-router-dom'

import axios from '@/store/axios'
import { isDemoMode } from '@/config/demo'

import './Header.css'

export default function Header() {
  const { isAsideOpen, toggleAside } = uiStore()
  const navigate = useNavigate()

  async function logout() {
    await axios.post('/v1/auth/logout')
    navigate('/ssologin')
  }
  return (
    <header className={isAsideOpen ? 'minify' : ''}>
      <div>
        <Button variant="light" onClick={toggleAside}>
          <List />
        </Button>
        {isDemoMode ? (
          <span className="badge text-bg-secondary">로컬 데모</span>
        ) : (
          <Button variant="secondary" type="button" onClick={() => logout()}>
            로그아웃
          </Button>
        )}
      </div>
    </header>
  )
}
