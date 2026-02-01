import { api } from './client'

export type BookingState = 'confirmado' | 'aguardando_confirmacao' | 'criado' | 'reagendado'

export interface BookingBody {
  customer_id: string
  professional_id: string
  start_time: string
  end_time: string
  notes?: string
}

export interface Booking {
  booking_id: string
  state: BookingState
  start_time: string
  end_time: string
}

export const createBooking = (body: BookingBody) =>
  api.post<{ booking_id: string; state: BookingState }>('/booking', body).then((res) => res.data)

export const confirmBooking = (bookingId: string) =>
  api.post<void>(`/booking/${bookingId}/confirm`)

export const cancelBooking = (bookingId: string) =>
  api.post<void>(`/booking/${bookingId}/cancel`)

export const getOccupied = (params: { professional_id: string; start_time: string; end_time: string }) =>
  api
    .get<Booking[]>('/booking/occupied', {
      params,
    })
    .then((res) => res.data)

export type Slot = { start_time: string; end_time: string }

export const getSlots = (params: { professional_id: string; date: string }) =>
  api.get<Slot[]>('/booking/slots', { params }).then((res) => res.data)

export const expirePending = () => api.post<{ expired: number }>('/maintenance/expire').then((res) => res.data)
