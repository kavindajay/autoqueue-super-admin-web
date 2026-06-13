import { useState } from 'react'
import type { FormEvent } from 'react'
import type { User, UpdateUserPayload, UserRole } from '../types'
import { updateUser } from '../api/superAdminApi'
import '../styles/modal.css'

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'user', label: 'User' },
  { value: 'station_admin', label: 'Station Admin' },
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'admin', label: 'Admin' },
]

interface Props {
  user: User
  onClose: () => void
  onSaved: (updated: User) => void
}

export default function EditUserModal({ user, onClose, onSaved }: Props) {
  const [form, setForm] = useState<UpdateUserPayload>({
    name: user.name,
    email: user.email,
    phone: user.phone ?? '',
    role: user.role,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const updated = await updateUser(user._id, form)
      onSaved(updated)
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } }
      setError(axiosErr?.response?.data?.message ?? 'Failed to update user.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card edit-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Edit User</h3>
          <button className="modal-close" onClick={onClose} disabled={loading}>
            &#10005;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body edit-modal-body">
            {error && <div className="edit-error">{error}</div>}

            <div className="edit-form-group">
              <label>Full Name *</label>
              <input
                value={form.name ?? ''}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name"
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Email Address *</label>
              <input
                type="email"
                value={form.email ?? ''}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@example.com"
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Phone Number</label>
              <input
                value={form.phone ?? ''}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Optional"
              />
            </div>

            <div className="edit-form-group">
              <label>Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <p className="edit-note">Password changes are not allowed from this panel.</p>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-modal-cancel" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-modal-primary" disabled={loading}>
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
