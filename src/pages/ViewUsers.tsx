import { useCallback, useEffect, useState } from 'react'
import type { User, UserRole } from '../types'
import { getUsers, deleteUser } from '../api/superAdminApi'
import UserDetailsModal from '../components/UserDetailsModal'
import EditUserModal from '../components/EditUserModal'
import ConfirmModal from '../components/ConfirmModal'
import '../styles/viewUsers.css'

const ROLE_OPTIONS = [
  { value: 'all', label: 'All Roles' },
  { value: 'user', label: 'User' },
  { value: 'station_admin', label: 'Station Admin' },
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'admin', label: 'Admin' },
] as const

type RoleFilter = (typeof ROLE_OPTIONS)[number]['value']

interface Alert {
  type: 'success' | 'error'
  msg: string
}

export default function ViewUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all')

  const [viewUser, setViewUser] = useState<User | null>(null)
  const [editUser, setEditUser] = useState<User | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [alert, setAlert] = useState<Alert | null>(null)

  const loadUsers = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getUsers({
        search: search.trim() || undefined,
        role: roleFilter === 'all' ? undefined : (roleFilter as UserRole),
      })
      setUsers(data)
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string }; status?: number } }
      const msg = axiosErr?.response?.data?.message ?? 'Check your backend connection.'
      setError(`Failed to load users (${axiosErr?.response?.status ?? 'network error'}): ${msg}`)
    } finally {
      setLoading(false)
    }
  }, [search, roleFilter])

  useEffect(() => {
    const t = setTimeout(loadUsers, search ? 420 : 0)
    return () => clearTimeout(t)
  }, [loadUsers])

  function showAlert(type: Alert['type'], msg: string) {
    setAlert({ type, msg })
    setTimeout(() => setAlert(null), 4000)
  }

  const handleEditSaved = (updated: User) => {
    setUsers((prev) => prev.map((u) => (u._id === updated._id ? updated : u)))
    setEditUser(null)
    showAlert('success', `"${updated.name}" updated successfully.`)
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteUser(deleteTarget._id)
      setUsers((prev) => prev.filter((u) => u._id !== deleteTarget._id))
      showAlert('success', `"${deleteTarget.name}" deleted successfully.`)
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } }
      showAlert('error', axiosErr?.response?.data?.message ?? 'Delete failed.')
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="view-users-page">
      <h2 className="page-title">Users Management</h2>

      {alert && (
        <div className={alert.type === 'success' ? 'success-banner' : 'error-banner'}>
          {alert.msg}
        </div>
      )}

      <div className="filters-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="role-select"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as RoleFilter)}
        >
          {ROLE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {loading && <div className="page-loading">Loading users…</div>}
      {error && <div className="page-error">{error}</div>}

      {!loading && !error && (
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length ? (
                users.map((user, index) => (
                  <tr key={user._id}>
                    <td className="row-num">{index + 1}</td>
                    <td className="td-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone ?? '—'}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-view" onClick={() => setViewUser(user)}>
                          View
                        </button>
                        <button className="btn-edit" onClick={() => setEditUser(user)}>
                          Edit
                        </button>
                        <button className="btn-delete" onClick={() => setDeleteTarget(user)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="no-data">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="table-footer">
            {users.length} user{users.length !== 1 ? 's' : ''} found
          </div>
        </div>
      )}

      {viewUser && (
        <UserDetailsModal user={viewUser} onClose={() => setViewUser(null)} />
      )}

      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onSaved={handleEditSaved}
        />
      )}

      <ConfirmModal
        visible={!!deleteTarget}
        title="Delete User"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
