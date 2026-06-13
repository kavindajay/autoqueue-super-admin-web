import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { createStationAdmin } from '../api/superAdminApi'
import type { ServiceKey, StationAdminDetails, StationDetails } from '../types'
import '../styles/createAdmin.css'

interface SERVICE_OPTION {
  key: ServiceKey
  label: string
}

const SERVICES: SERVICE_OPTION[] = [
  { key: 'oil-change', label: 'Oil Change' },
  { key: 'wash', label: 'Vehicle Wash' },
  { key: 'tyre', label: 'Tyre Service' },
  { key: 'battery', label: 'Battery Service' },
  { key: 'general', label: 'General Service' },
]

type AdminForm = StationAdminDetails & { confirmPassword: string }
type StationForm = Omit<StationDetails, 'services'>

const EMPTY_ADMIN: AdminForm = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
}

const EMPTY_STATION: StationForm = {
  name: '',
  address: '',
  city: '',
  phone: '',
  description: '',
  openTime: '',
  closeTime: '',
}

export default function CreateStationAdmin() {
  const [admin, setAdmin] = useState<AdminForm>(EMPTY_ADMIN)
  const [station, setStation] = useState<StationForm>(EMPTY_STATION)
  const [services, setServices] = useState<ServiceKey[]>([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleAdminChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setAdmin((prev) => ({ ...prev, [name]: value }))
  }

  const handleStationChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setStation((prev) => ({ ...prev, [name]: value }))
  }

  const toggleService = (key: ServiceKey) => {
    setServices((prev) =>
      prev.includes(key) ? prev.filter((s) => s !== key) : [...prev, key]
    )
  }

  const resetForm = () => {
    setAdmin(EMPTY_ADMIN)
    setStation(EMPTY_STATION)
    setServices([])
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (admin.password !== admin.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (admin.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (services.length === 0) {
      setError('Please select at least one service.')
      return
    }

    setLoading(true)
    try {
      const result = await createStationAdmin({
        admin: {
          name: admin.name,
          email: admin.email,
          phone: admin.phone,
          password: admin.password,
        },
        station: { ...station, services },
      })
      setSuccess(result.message ?? 'Station admin and service station created successfully!')
      resetForm()
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } }
      setError(axiosErr?.response?.data?.message ?? 'Failed to create station admin.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-admin-page">
      <h2 className="page-title">Create Station Admin</h2>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} noValidate>

        {/* ── Section 1: Station Admin ── */}
        <div className="form-card">
          <div className="form-section-header">
            <div className="section-badge">1</div>
            <div>
              <h3>Station Admin Details</h3>
              <p>Account credentials for the station admin login</p>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                name="name"
                value={admin.name}
                onChange={handleAdminChange}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={admin.email}
                onChange={handleAdminChange}
                placeholder="john@example.com"
                required
              />
            </div>
          </div>

          <div className="form-row single">
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                name="phone"
                value={admin.phone}
                onChange={handleAdminChange}
                placeholder="0771234567"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={admin.password}
                onChange={handleAdminChange}
                placeholder="Min. 6 characters"
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={admin.confirmPassword}
                onChange={handleAdminChange}
                placeholder="Repeat password"
                required
              />
            </div>
          </div>
        </div>

        {/* ── Section 2: Service Station ── */}
        <div className="form-card">
          <div className="form-section-header">
            <div className="section-badge">2</div>
            <div>
              <h3>Service Station Details</h3>
              <p>Station info visible to mobile app users</p>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Station Name *</label>
              <input
                name="name"
                value={station.name}
                onChange={handleStationChange}
                placeholder="Auto Care Colombo"
                required
              />
            </div>
            <div className="form-group">
              <label>City *</label>
              <input
                name="city"
                value={station.city}
                onChange={handleStationChange}
                placeholder="Colombo 03"
                required
              />
            </div>
          </div>

          <div className="form-row single">
            <div className="form-group">
              <label>Address *</label>
              <input
                name="address"
                value={station.address}
                onChange={handleStationChange}
                placeholder="123 Galle Road"
                required
              />
            </div>
          </div>

          <div className="form-row single">
            <div className="form-group">
              <label>Station Phone *</label>
              <input
                name="phone"
                value={station.phone}
                onChange={handleStationChange}
                placeholder="0112345678"
                required
              />
            </div>
          </div>

          <div className="form-row single">
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={station.description}
                onChange={handleStationChange}
                placeholder="Reliable vehicle service centre..."
                rows={3}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Opening Time *</label>
              <input
                type="time"
                name="openTime"
                value={station.openTime}
                onChange={handleStationChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Closing Time *</label>
              <input
                type="time"
                name="closeTime"
                value={station.closeTime}
                onChange={handleStationChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Available Services * <span className="label-hint">(select at least one)</span></label>
            <div className="services-grid">
              {SERVICES.map(({ key, label }) => {
                const checked = services.includes(key)
                return (
                  <label
                    key={key}
                    className={`service-checkbox${checked ? ' checked' : ''}`}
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

        {/* ── Actions ── */}
        <div className="form-actions-bar">
          <button type="button" className="btn-secondary" onClick={resetForm}>
            Clear Form
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Station Admin'}
          </button>
        </div>

      </form>
    </div>
  )
}
