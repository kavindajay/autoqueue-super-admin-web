import { NavLink } from 'react-router-dom'
import '../styles/sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">&#9889;</span>
        <span className="brand-name">AutoQueue</span>
      </div>
      <p className="sidebar-role-tag">Super Admin</p>
      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard/users"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="nav-icon">&#128101;</span>
          <span>Users</span>
        </NavLink>
        <NavLink
          to="/dashboard/stations"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="nav-icon">&#127970;</span>
          <span>Stations</span>
        </NavLink>
        <NavLink
          to="/dashboard/create-admin"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="nav-icon">&#43;</span>
          <span>Create Station Admin</span>
        </NavLink>
      </nav>
    </aside>
  )
}
