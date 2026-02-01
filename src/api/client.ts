import axios from 'axios'

// Base da API:
// - Se VITE_API_BASE estiver definido, usa-o.
// - Em localhost, cai para http://localhost:7071/api (Func local).
// - Caso contrário, tenta /api (quando há proxy ou path no mesmo domínio).
const fallbackLocal = typeof window !== 'undefined' && window.location.hostname === 'localhost'
const baseURL = import.meta.env.VITE_API_BASE ?? (fallbackLocal ? 'http://localhost:7071/api' : '/api')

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
