import { api } from './client'

export type MeResponse = {
  user_id: string
  phone: string
  first_name?: string
  last_name?: string
  auth_disabled?: boolean
}

export const fetchMe = () => api.get<MeResponse>('/auth/me').then((r) => r.data)
