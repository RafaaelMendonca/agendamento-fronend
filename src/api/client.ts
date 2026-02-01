import axios from 'axios'

// Em dev usamos proxy do Vite (/api -> http://localhost:7071).
// Em prod, defina VITE_API_BASE (ex.: https://sua-func.azurewebsites.net/api).
const baseURL = import.meta.env.VITE_API_BASE ?? '/api'

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Injeta Authorization se existir token salvo pelo AuthContext (localStorage).
api.interceptors.request.use((config) => {
  const saved = localStorage.getItem('navalha.auth')
  if (saved) {
    try {
      const { token } = JSON.parse(saved)
      if (token) {
        config.headers = config.headers ?? {}
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch {
      /* ignore */
    }
  }
  return config
})
