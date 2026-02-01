export const pendingKey = (userId?: string | null, phone?: string | null) =>
  `navalha.pendingBookings:${userId ?? phone ?? 'anon'}`
