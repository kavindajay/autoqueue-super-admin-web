import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import type { Station, UpdateStationPayload, ServiceKey } from '../types'
import { updateStation } from '../api/superAdminApi'
import '../styles/modal.css'

const SERVICES: { key: ServiceKey; label: string }[] = [
  { key: 'oil-change', label: 'Oil Change' },
  { key: 'wash', label: 'Vehicle Wash' },
  { key: 'tyre', label: 'Tyre Service' },
  { key: 'battery', label: 'Battery Service' },
  { key: 'general', label: 'General Service' },
]

interface Props {
  station: Station
  onClose: () => void
  onSaved: (updated: Station) => void
}

export default function EditStationModal({ station, onClose, onSaved }: Props) {
  const [form, setForm] = useState<UpdateStationPayload>({
    name: station.name,
    address: station.address,
    city: station.city,
    phone: station.phone,
    description: station.description ?? '',
    openTime: station.openTime,
    closeTime: station.closeTime,
    services: [...station.services],
    imageUrl: station.imageUrl ?? '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const toggleService = (key: ServiceKey) => {
    setForm((prev) => {
      const current = prev.services ?? []
      return {
        ...prev,
        services: current.includes(key)
          ? current.filter((s) => s !== key)
          : [...current, key],
      }
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const updated = await updateStation(station._id, form)
      onSaved(updated)
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } }
      setError(axiosErr?.response?.data?.message ?? 'Failed to update station.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card edit-modal-card wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Edit Station</h3>
          <button className="modal-close" onClick={onClose} disabled={loading}>
            &#10005;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body edit-modal-body">
            {error && <div className="edit-error">{error}</div>}

            <div className="edit-form-row">
              <div className="edit-form-group">
                <label>Station Name *</label>
                <input
                  name="name"
                  value={form.name ?? ''}
                  onChange={handleChange}
                  placeholder="Auto Care Centre"
                  required
                />
              </div>
              <div className="edit-form-group">
                <label>City *</label>
                <input
                  name="city"
                  value={form.city ?? ''}
                  onChange={handleChange}
                  placeholder="Colombo 03"
                  required
                />
              </div>
            </div>

            <div className="edit-form-group">
              <label>Address *</label>
              <input
                name="address"
                value={form.address ?? ''}
                onChange={handleChange}
                placeholder="123 Galle Road"
                required
              />
            </div>

            <div className="edit-form-row">
              <div className="edit-form-group">
                <label>Phone *</label>
                <input
                  name="phone"
                  value={form.phone ?? ''}
                  onChange={handleChange}
                  placeholder="0112345678"
                  required
                />
              </div>
              <div className="edit-form-group">
                <label>Image URL</label>
                <input
                  name="imageUrl"
                  value={form.imageUrl ?? ''}
                  onChange={handleChange}
                  placeholder="https://... (optional)"
                />
              </div>
            </div>

            <div className="edit-form-row">
              <div className="edit-form-group">
                <label>Open Time *</label>
                <input
                  type="time"
                  name="openTime"
                  value={form.openTime ?? ''}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="edit-form-group">
                <label>Close Time *</label>
                <input
                  type="time"
                  name="closeTime"
                  value={form.closeTime ?? ''}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="edit-form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description ?? ''}
                onChange={handleChange}
                rows={3}
                placeholder="Brief description of this station..."
              />
            </div>

            <div className="edit-form-group">
              <label>Services</label>
              <div className="services-check-grid">
                {SERVICES.map(({ key, label }) => {
                  const checked = (form.services ?? []).includes(key)
                  return (
                    <label
                      key={key}
                      className={`service-check-item ${checked ? 'checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(key)}
                      />
                      <span>{label}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-modal-cancel"
              onClick={onClose}
              disabled={loading}
            >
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
