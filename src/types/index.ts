// ── Users ────────────────────────────────────────────────────────────────

export type UserRole = 'user' | 'station_admin' | 'super_admin' | 'admin'

export interface User {
  _id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  createdAt: string
}

export interface AuthResponse {
  message: string
  token: string
  user: {
    _id: string
    name: string
    email: string
    role: string
  }
}

export interface UsersApiResponse {
  success: boolean
  count: number
  users: User[]
}

export interface UserApiResponse {
  success: boolean
  user: User
}

export interface UpdateUserPayload {
  name?: string
  email?: string
  phone?: string
  role?: UserRole
}

// ── Stations ─────────────────────────────────────────────────────────────

export type ServiceKey = 'oil-change' | 'wash' | 'tyre' | 'battery' | 'general'

export interface Station {
  _id: string
  name: string
  address: string
  city: string
  phone: string
  description?: string
  openTime: string
  closeTime: string
  services: ServiceKey[]
  rating?: number
  reviewCount?: number
  imageUrl?: string
  admin?: {
    _id: string
    name: string
    email: string
  }
  createdAt: string
}

export interface StationsApiResponse {
  success: boolean
  count: number
  stations: Station[]
}

export interface StationApiResponse {
  success: boolean
  station: Station
}

export interface UpdateStationPayload {
  name?: string
  address?: string
  city?: string
  phone?: string
  description?: string
  openTime?: string
  closeTime?: string
  services?: ServiceKey[]
  imageUrl?: string
}

// ── Create Station Admin (form payload) ──────────────────────────────────

export interface StationAdminDetails {
  name: string
  email: string
  phone: string
  password: string
}

export interface StationDetails {
  name: string
  address: string
  city: string
  phone: string
  description: string
  openTime: string
  closeTime: string
  services: ServiceKey[]
}

export interface CreateStationAdminPayload {
  admin: StationAdminDetails
  station: StationDetails
}

export interface CreateStationAdminResponse {
  success: boolean
  message: string
  user: User
}

// ── Shared ────────────────────────────────────────────────────────────────

export interface DeleteResponse {
  success: boolean
  message: string
}
