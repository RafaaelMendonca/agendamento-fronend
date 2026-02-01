import { useState } from 'react'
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

  if (token) {
    return (
      <section style={{ padding: '48px 0' }}>
        <div className="container card" style={{ display: 'grid', gap: 12 }}>
          <div className="section-title" style={{ margin: 0 }}>
            Você já está logado
          </div>
          <div className="section-subtitle" style={{ margin: 0 }}>Telefone: {phone}</div>
          <button className="btn" type="button" onClick={() => navigate('/agendar')}>
            Ir para agendar
          </button>
        </div>
      </section>
    )
  }

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container card" style={{ display: 'grid', gap: 16, maxWidth: 520 }}>
        <div>
          <div className="section-title" style={{ margin: 0 }}>
            Entrar
          </div>
          <div className="section-subtitle" style={{ margin: 0 }}>
            Faça login para que a sessão permaneça ativa. O token fica salvo no dispositivo.
          </div>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <label>
            Telefone (E.164)
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <PhoneCall size={18} color="var(--muted)" />
              <input
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                required
                placeholder="+5511999990000"
              />
            </div>
          </label>
          <label>
            Senha
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Lock size={18} color="var(--muted)" />
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                required
                placeholder="••••••"
              />
            </div>
          </label>
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
          {error && <span style={{ color: '#ff9d9d' }}>{error}</span>}
        </form>
      </div>
    </section>
  )
}
