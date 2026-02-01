import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Lock, PhoneCall } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const { loginUser, loading, error, token, phone } = useAuth()
  const [digits, setDigits] = useState('') // apenas números nacionais (sem +55)
  const [form, setForm] = useState({ password: '' })
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const e164 = toE164(digits)
    loginUser({ phone: e164, password: form.password })
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault()
      setDigits((prev) => prev.slice(0, -1))
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/agendar', { replace: true })
    }
  }, [token, navigate])

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container card" style={{ display: 'grid', gap: 16, maxWidth: 520 }}>
        <div>
          <div className="section-title" style={{ margin: 0 }}>
            Entrar
          </div>
          <div className="section-subtitle" style={{ margin: 0 }}>
            Faça login para continuar.
          </div>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <label>
            Telefone
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <PhoneCall size={18} color="var(--muted)" />
              <input
                value={digits ? formatPhone(digits) : ''}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '')
                  const withoutCountry = raw.replace(/^55/, '')
                  const onlyDigits = withoutCountry.slice(0, 11) // DDD + 9
                  setDigits(onlyDigits)
                }}
                onKeyDown={handleKeyDown}
                required
                placeholder="+55 (__) _____-____"
                inputMode="numeric"
              />
            </div>
          </label>
          <label>
            Senha
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              required
              placeholder="Sua senha"
            />
          </label>
          <button className="btn" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
          {error && <span style={{ color: '#ff9d9d' }}>{error}</span>}
        </form>
      </div>
    </section>
  )
}

function formatPhone(nationalDigits: string) {
  const padded = (nationalDigits + '___________').slice(0, 11)
  const ddd = padded.slice(0, 2)
  const first = padded.slice(2, 7)
  const last = padded.slice(7, 11)
  return `+55 (${ddd}) ${first}-${last}`
}

function toE164(nationalDigits: string) {
  const cleaned = nationalDigits.replace(/\D/g, '').slice(0, 11)
  return cleaned ? `+55${cleaned}` : ''
}
