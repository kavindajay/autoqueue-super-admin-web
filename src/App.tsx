import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import CreateStationAdmin from './pages/CreateStationAdmin'
import ViewUsers from './pages/ViewUsers'
import StationsPage from './pages/StationsPage'
import ProtectedRoute from './routes/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="users" replace />} />
        <Route path="users" element={<ViewUsers />} />
        <Route path="stations" element={<StationsPage />} />
        <Route path="create-admin" element={<CreateStationAdmin />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard/users" replace />} />
    </Routes>
  )
}

export default App
