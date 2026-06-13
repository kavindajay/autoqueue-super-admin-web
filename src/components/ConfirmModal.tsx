import '../styles/modal.css'

interface Props {
  visible: boolean
  title: string
  message: string
  confirmLabel?: string
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = 'Delete',
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  if (!visible) return null

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card confirm-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onCancel} disabled={loading}>
            &#10005;
          </button>
        </div>

        <div className="modal-body confirm-body">
          <div className="confirm-icon">&#9888;&#65039;</div>
          <p className="confirm-message">{message}</p>
        </div>

        <div className="modal-footer">
          <button className="btn-modal-cancel" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn-modal-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
