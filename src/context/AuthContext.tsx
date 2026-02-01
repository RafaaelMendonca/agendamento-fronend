import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login, type AuthPayload } from '../api/auth'
import { useMutation } from '@tanstack/react-query'

type AuthState = {
  token: string | null
  userId: string | null
  phone: string | null
}

type AuthContextValue = AuthState & {
  loginUser: (payload: AuthPayload) => void
  logout: () => void
  loading: boolean
  error: string | null
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const STORAGE_KEY = 'navalha.auth'

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<AuthState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return { token: null, userId: null, phone: null }
    try {
      return JSON.parse(saved) as AuthState
    } catch {
      return { token: null, userId: null, phone: null }
    }
  })

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      const next = { token: data.token, userId: data.user_id, phone: data.phone }
      setState(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    },
  })

  const logout = () => {
    setState({ token: null, userId: null, phone: null })
    localStorage.removeItem(STORAGE_KEY)
  }

  useEffect(() => {
    if (state.token) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }
  }, [state])

  const value = useMemo(
    () => ({
      ...state,
      loginUser: (payload: AuthPayload) => mutation.mutate(payload),
      logout,
      loading: mutation.isPending,
      error: mutation.isError ? mutation.error?.message ?? 'Erro ao autenticar' : null,
    }),
    [state, mutation]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return ctx
}
