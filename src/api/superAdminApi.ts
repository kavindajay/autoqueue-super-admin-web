import axiosInstance from './axiosInstance'
import type {
  AuthResponse,
  CreateStationAdminPayload,
  CreateStationAdminResponse,
  DeleteResponse,
  Station,
  StationApiResponse,
  UpdateStationPayload,
  UpdateUserPayload,
  User,
  UserRole,
  UserApiResponse,
} from '../types'

// ── Auth ─────────────────────────────────────────────────────────────────

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>('/api/auth/login', { email, password })
  return response.data
}

// ── Users ─────────────────────────────────────────────────────────────────

export const getUsers = async (params?: {
  search?: string
  role?: UserRole
}): Promise<User[]> => {
  const response = await axiosInstance.get('/api/super-admin/users', { params })
  const d = response.data
  console.log('[getUsers] raw response.data:', d)
  // handle: { users:[...] }  |  { data:[...] }  |  [...]  |  { success, users:[...] }
  if (Array.isArray(d)) return d
  if (Array.isArray(d?.users)) return d.users
  if (Array.isArray(d?.data)) return d.data
  return []
}

export const getUserById = async (id: string): Promise<User> => {
  const response = await axiosInstance.get<UserApiResponse>(`/api/super-admin/users/${id}`)
  return response.data.user
}

export const updateUser = async (id: string, data: UpdateUserPayload): Promise<User> => {
  const response = await axiosInstance.put<UserApiResponse>(`/api/super-admin/users/${id}`, data)
  return response.data.user
}

export const deleteUser = async (id: string): Promise<DeleteResponse> => {
  const response = await axiosInstance.delete<DeleteResponse>(`/api/super-admin/users/${id}`)
  return response.data
}

// ── Station Admins (creation) ─────────────────────────────────────────────

export const createStationAdmin = async (
  payload: CreateStationAdminPayload
): Promise<CreateStationAdminResponse> => {
  const response = await axiosInstance.post<CreateStationAdminResponse>(
    '/api/super-admin/station-admins',
    payload
  )
  return response.data
}

// ── Stations ──────────────────────────────────────────────────────────────

export const getStations = async (params?: {
  search?: string
  city?: string
  service?: string
}): Promise<Station[]> => {
  const response = await axiosInstance.get('/api/super-admin/stations', { params })
  const d = response.data
  console.log('[getStations] raw response.data:', d)
  // handle: { stations:[...] }  |  { data:[...] }  |  [...]
  if (Array.isArray(d)) return d
  if (Array.isArray(d?.stations)) return d.stations
  if (Array.isArray(d?.data)) return d.data
  return []
}

export const getStationById = async (id: string): Promise<Station> => {
  const response = await axiosInstance.get<StationApiResponse>(`/api/super-admin/stations/${id}`)
  return response.data.station
}

export const updateStation = async (
  id: string,
  data: UpdateStationPayload
): Promise<Station> => {
  const response = await axiosInstance.put<StationApiResponse>(
    `/api/super-admin/stations/${id}`,
    data
  )
  return response.data.station
}

export const deleteStation = async (id: string): Promise<DeleteResponse> => {
  const response = await axiosInstance.delete<DeleteResponse>(
    `/api/super-admin/stations/${id}`
  )
  return response.data
}
