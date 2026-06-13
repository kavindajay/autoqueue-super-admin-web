import { useCallback, useEffect, useState } from 'react'
import type { Station, ServiceKey } from '../types'
import { getStations, deleteStation } from '../api/superAdminApi'
import EditStationModal from '../components/EditStationModal'
import ConfirmModal from '../components/ConfirmModal'
import '../styles/stationsPage.css'

const SERVICE_OPTIONS: { value: ServiceKey | ''; label: string }[] = [
  { value: '', label: 'All Services' },
  { value: 'oil-change', label: 'Oil Change' },
  { value: 'wash', label: 'Vehicle Wash' },
  { value: 'tyre', label: 'Tyre Service' },
  { value: 'battery', label: 'Battery Service' },
  { value: 'general', label: 'General Service' },
]

const SERVICE_LABELS: Record<ServiceKey, string> = {
  'oil-change': 'Oil Change',
  wash: 'Wash',
  tyre: 'Tyre',
  battery: 'Battery',
  general: 'General',
}

interface Alert {
  type: 'success' | 'error'
  msg: string
}

export default function StationsPage() {
  const [stations, setStations] = useState<Station[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [serviceFilter, setServiceFilter] = useState<ServiceKey | ''>('')

  const [editStation, setEditStation] = useState<Station | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Station | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [alert, setAlert] = useState<Alert | null>(null)

  const loadStations = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getStations({
        search: search.trim() || undefined,
        city: cityFilter.trim() || undefined,
        service: serviceFilter || undefined,
      })
      setStations(data)
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string }; status?: number } }
      const msg = axiosErr?.response?.data?.message ?? 'Check your backend connection.'
      setError(
        `Failed to load stations (${axiosErr?.response?.status ?? 'network error'}): ${msg}`
      )
    } finally {
      setLoading(false)
    }
  }, [search, cityFilter, serviceFilter])

  useEffect(() => {
    const t = setTimeout(loadStations, search || cityFilter ? 420 : 0)
    return () => clearTimeout(t)
  }, [loadStations])

  function showAlert(type: Alert['type'], msg: string) {
    setAlert({ type, msg })
    setTimeout(() => setAlert(null), 4000)
  }

  const handleEditSaved = (updated: Station) => {
    setStations((prev) => prev.map((s) => (s._id === updated._id ? updated : s)))
    setEditStation(null)
    showAlert('success', `"${updated.name}" updated successfully.`)
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteStation(deleteTarget._id)
      setStations((prev) => prev.filter((s) => s._id !== deleteTarget._id))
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
    <div className="stations-page">
      <h2 className="page-title">Service Stations</h2>

      {alert && (
        <div className={alert.type === 'success' ? 'success-banner' : 'error-banner'}>
          {alert.msg}
        </div>
      )}

      <div className="filters-bar stations-filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search by station name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          className="search-input city-input"
          placeholder="Filter by city…"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
        />
        <select
          className="role-select"
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value as ServiceKey | '')}
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {loading && <div className="page-loading">Loading stations…</div>}
      {error && <div className="page-error">{error}</div>}

      {!loading && !error && (
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Station Name</th>
                <th>City</th>
                <th>Phone</th>
                <th>Services</th>
                <th>Hours</th>
                <th>Linked Admin</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stations.length ? (
                stations.map((station, index) => (
                  <tr key={station._id}>
                    <td className="row-num">{index + 1}</td>
                    <td className="td-name">{station.name}</td>
                    <td>{station.city}</td>
                    <td>{station.phone}</td>
                    <td>
                      <div className="service-chips-cell">
                        {(station.services ?? []).map((s) => (
                          <span key={s} className="service-chip-sm">
                            {SERVICE_LABELS[s] ?? s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="hours-cell">
                      {station.openTime} – {station.closeTime}
                    </td>
                    <td>
                      {station.admin ? (
                        <span className="admin-linked">{station.admin.name}</span>
                      ) : (
                        <span className="admin-none">—</span>
                      )}
                    </td>
                    <td>
                      <div className="action-btns">
                        <button
                          className="btn-edit"
                          onClick={() => setEditStation(station)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => setDeleteTarget(station)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="no-data">
                    No stations found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="table-footer">
            {stations.length} station{stations.length !== 1 ? 's' : ''} found
          </div>
        </div>
      )}

      {editStation && (
        <EditStationModal
          station={editStation}
          onClose={() => setEditStation(null)}
          onSaved={handleEditSaved}
        />
      )}

      <ConfirmModal
        visible={!!deleteTarget}
        title="Delete Station"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
