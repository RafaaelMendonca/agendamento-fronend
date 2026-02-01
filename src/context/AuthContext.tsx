import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login, signup, type AuthPayload, type SignupPayload } from '../api/auth'
import { fetchMe, type MeResponse } from '../api/me'
import { useMutation, useQuery } from '@tanstack/react-query'
import { pendingKey } from '../utils/storage'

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
      // Preserva nome/sobrenome se já estavam salvos localmente (login não retorna esses campos).
      const saved = localStorage.getItem(STORAGE_KEY)
      let persistedNames: { firstName: string | null; lastName: string | null } = { firstName: null, lastName: null }
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Partial<AuthState>
          persistedNames = { firstName: parsed.firstName ?? null, lastName: parsed.lastName ?? null }
        } catch {
          /* ignore */
        }
      }
      const next: AuthState = {
        token: data.token,
        userId: data.user_id,
        phone: data.phone,
        firstName: persistedNames.firstName,
        lastName: persistedNames.lastName,
      }
      // limpa pendências do usuário anterior
      const prevKey = pendingKey(state.userId, state.phone)
      localStorage.removeItem(prevKey)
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
      // limpa pendências do usuário anterior
      const prevKey = pendingKey(state.userId, state.phone)
      localStorage.removeItem(prevKey)
      setState(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      mutation.mutate({ phone: variables.phone, password: variables.password })
    },
  })

  const logout = () => {
    setState({ token: null, userId: null, phone: null, firstName: null, lastName: null })
    localStorage.removeItem(STORAGE_KEY)
  }

  const meQuery = useQuery<MeResponse>({
    queryKey: ['me', state.token],
    queryFn: () => fetchMe(),
    enabled: !!state.token,
    retry: 1,
  })

  useEffect(() => {
    if (meQuery.isSuccess && meQuery.data && !meQuery.data.auth_disabled) {
      const data = meQuery.data
      setState((prev) => {
        const next = {
          ...prev,
          userId: data.user_id ?? prev.userId,
          phone: data.phone ?? prev.phone,
          firstName: data.first_name ?? prev.firstName,
          lastName: data.last_name ?? prev.lastName,
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        return next
      })
    }
  }, [meQuery.isSuccess, meQuery.data])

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
      loading: mutation.isPending || signupMutation.isPending || meQuery.isFetching,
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
