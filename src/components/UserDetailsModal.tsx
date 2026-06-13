import type { User } from '../types'
import '../styles/modal.css'

interface Props {
  user: User
  onClose: () => void
}

export default function UserDetailsModal({ user, onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>User Details</h3>
          <button className="modal-close" onClick={onClose}>
            &#10005;
          </button>
        </div>
        <div className="modal-body">
          <div className="detail-row">
            <span className="detail-label">Name</span>
            <span className="detail-value">{user.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{user.phone ?? '—'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Role</span>
            <span className={`role-badge ${user.role}`}>
              {user.role.replace('_', ' ')}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">User ID</span>
            <span className="detail-value detail-id">{user._id}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Joined</span>
            <span className="detail-value">
              {new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
