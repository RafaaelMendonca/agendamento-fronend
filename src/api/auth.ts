import { api } from './client'

export type AuthPayload = { phone: string; password: string }
export type SignupPayload = AuthPayload & { first_name: string; last_name: string }

export const signup = (body: SignupPayload) =>
  api.post<{ id: string; phone: string; first_name: string; last_name: string }>('/auth/signup', body).then((r) => r.data)

export const login = (body: AuthPayload) =>
  api.post<{ token: string; user_id: string; phone: string }>('/auth/login', body).then((r) => r.data)
