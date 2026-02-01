import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Lock, PhoneCall } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const { loginUser, loading, error, token, phone } = useAuth()
  const [form, setForm] = useState({ phone: '+55', password: '' })
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    loginUser(form)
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
                value={form.phone}
                onChange={(e) => {
                  const onlyDigits = e.target.value.replace(/[^\d]/g, '')
                  const withPrefix = onlyDigits.startsWith('55') ? `+${onlyDigits}` : `+55${onlyDigits.replace(/^55/, '')}`
                  setForm((p) => ({ ...p, phone: withPrefix }))
                }}
                required
                placeholder="+55 (11) 98888-7777"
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
