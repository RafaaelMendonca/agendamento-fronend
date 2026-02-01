import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { PhoneCall } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const { loginUser, signupUser, loading, error, token } = useAuth()
  const [digits, setDigits] = useState('') // apenas números nacionais (sem +55)
  const [form, setForm] = useState({ password: '', first_name: '', last_name: '' })
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const e164 = toE164(digits)
    if (mode === 'login') {
      loginUser({ phone: e164, password: form.password })
    } else {
      signupUser({ phone: e164, password: form.password, first_name: form.first_name, last_name: form.last_name })
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault()
      setDigits((prev) => {
        const next = prev.slice(0, -1)
        queueCaret(next)
        return next
      })
    }
  }

  const queueCaret = (nextDigits: string) => {
    requestAnimationFrame(() => {
      const el = inputRef.current
      if (!el) return
      const pos = caretPos(nextDigits)
      el.setSelectionRange(pos, pos)
    })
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
            {mode === 'login' ? 'Entrar' : 'Criar conta'}
          </div>
          <div className="section-subtitle" style={{ margin: 0 }}>
            {mode === 'login' ? 'Faça login para continuar.' : 'Crie sua conta com telefone e senha.'}
          </div>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          {mode === 'signup' && (
            <>
              <label>
                Nome
                <input
                  className="input-lg"
                  value={form.first_name}
                  onChange={(e) => setForm((p) => ({ ...p, first_name: e.target.value }))}
                  required
                  placeholder="Seu primeiro nome"
                />
              </label>
              <label>
                Sobrenome
                <input
                  className="input-lg"
                  value={form.last_name}
                  onChange={(e) => setForm((p) => ({ ...p, last_name: e.target.value }))}
                  required
                  placeholder="Seu sobrenome"
                />
              </label>
            </>
          )}
          <label>
            Telefone
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <PhoneCall size={18} color="var(--muted)" />
              <input
                ref={inputRef}
                className="input-lg"
                value={formatPhone(digits)}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '')
                  const withoutCountry = raw.replace(/^55/, '')
                  const onlyDigits = withoutCountry.slice(0, 11) // DDD + 9
                  setDigits(onlyDigits)
                  queueCaret(onlyDigits)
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
              className="input-lg"
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              required
              placeholder="Sua senha"
            />
          </label>
          <button
            className="btn btn-lg"
            type="submit"
            disabled={loading || !digits || (mode === 'signup' && (!form.first_name || !form.last_name))}
            style={{ width: '100%' }}
          >
            {loading ? 'Processando...' : mode === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
          {error && <span style={{ color: '#ff9d9d' }}>{error}</span>}
          <div style={{ textAlign: 'center', color: 'var(--muted)', marginTop: 6 }}>
            {mode === 'login' ? (
              <>
                Não tem conta?{' '}
                <a
                  href="#signup"
                  style={{ color: 'var(--accent)', cursor: 'pointer' }}
                  onClick={(e) => {
                    e.preventDefault()
                    setMode('signup')
                  }}
                >
                  Cadastre-se
                </a>
              </>
            ) : (
              <>
                Já tem conta?{' '}
                <a
                  href="#login"
                  style={{ color: 'var(--accent)', cursor: 'pointer' }}
                  onClick={(e) => {
                    e.preventDefault()
                    setMode('login')
                  }}
                >
                  Entrar
                </a>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

const TEMPLATE = '+55 (__) _____-____'

function formatPhone(nationalDigits: string) {
  let output = ''
  let digitIndex = 0
  for (const ch of TEMPLATE) {
    if (ch === '_' && digitIndex < nationalDigits.length) {
      output += nationalDigits[digitIndex]
      digitIndex++
    } else {
      output += ch
    }
  }
  return output
}

function toE164(nationalDigits: string) {
  const cleaned = nationalDigits.replace(/\D/g, '').slice(0, 11)
  return cleaned ? `+55${cleaned}` : ''
}

function caretPos(nationalDigits: string) {
  const formatted = formatPhone(nationalDigits)
  const idx = formatted.indexOf('_')
  return idx === -1 ? formatted.length : idx
}
