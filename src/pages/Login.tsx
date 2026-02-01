import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Lock, PhoneCall } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const { loginUser, loading, error, token, phone } = useAuth()
  const [digits, setDigits] = useState('') // apenas números nacionais (sem +55)
  const [form, setForm] = useState({ password: '' })
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const e164 = toE164(digits)
    loginUser({ phone: e164, password: form.password })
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
                ref={inputRef}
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
