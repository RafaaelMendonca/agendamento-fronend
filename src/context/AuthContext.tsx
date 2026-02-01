import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login, signup, type AuthPayload, type SignupPayload } from '../api/auth'
import { useMutation } from '@tanstack/react-query'

type AuthState = {
  token: string | null
  userId: string | null
  phone: string | null
  firstName: string | null
  lastName: string | null
}

type AuthContextValue = AuthState & {
  loginUser: (payload: AuthPayload) => void
  signupUser: (payload: SignupPayload) => void
  logout: () => void
  loading: boolean
  error: string | null
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const STORAGE_KEY = 'navalha.auth'

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<AuthState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved)
      return { token: null, userId: null, phone: null, firstName: null, lastName: null }
    try {
      return JSON.parse(saved) as AuthState
    } catch {
      return { token: null, userId: null, phone: null, firstName: null, lastName: null }
    }
  })

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      const next: AuthState = { token: data.token, userId: data.user_id, phone: data.phone, firstName: null, lastName: null }
      setState(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    },
  })

  const signupMutation = useMutation({
    mutationFn: signup,
    onSuccess: (_, variables) => {
      const next: AuthState = {
        token: null,
        userId: null,
        phone: variables.phone,
        firstName: variables.first_name,
        lastName: variables.last_name,
      }
      setState(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      mutation.mutate({ phone: variables.phone, password: variables.password })
    },
  })

  const logout = () => {
    setState({ token: null, userId: null, phone: null, firstName: null, lastName: null })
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
      signupUser: (payload: SignupPayload) => signupMutation.mutate(payload),
      logout,
      loading: mutation.isPending || signupMutation.isPending,
      error:
        mutation.isError || signupMutation.isError
          ? (mutation.error as Error | undefined)?.message ??
            (signupMutation.error as Error | undefined)?.message ??
            'Erro ao autenticar'
          : null,
    }),
    [state, mutation, signupMutation]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return ctx
}
