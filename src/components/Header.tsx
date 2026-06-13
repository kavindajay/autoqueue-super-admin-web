import { useNavigate } from 'react-router-dom'
import '../styles/header.css'

export default function Header() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  let user: { name?: string } | null = null
  try {
    const userStr = localStorage.getItem('user')
    user = userStr ? (JSON.parse(userStr) as { name?: string }) : null
  } catch {
    user = null
  }

  return (
    <header className="header">
      <div className="header-title">Super Admin Dashboard</div>
      <div className="header-right">
        <span className="header-user">{user?.name ?? 'Super Admin'}</span>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}
