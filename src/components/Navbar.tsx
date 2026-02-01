import { Link, useLocation } from 'react-router-dom'
import { Scissors, CalendarClock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export const Navbar = () => {
  const { pathname } = useLocation()
  const { token, phone, logout } = useAuth()
  return (
    <header style={{ borderBottom: '1px solid var(--border)', backdropFilter: 'blur(10px)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              border: '1px dashed var(--border)',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--muted)',
            }}
            title="Espaço para seu logo"
          >
            <Scissors size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 800, letterSpacing: -0.03, fontSize: '1.05rem' }}>Navalha Fina</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Barbearia & Agenda inteligente</div>
          </div>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <NavLink to="/" active={pathname === '/'} label="Início" />
          <NavLink to="/agendar" active={pathname === '/agendar'} label="Agendar" />
          <NavLink to="/confirmar" active={pathname === '/confirmar'} label="Confirmar" />
          <NavLink to="/dashboard" active={pathname === '/dashboard'} label="Dashboard" />
          <NavLink to="/manutencao" active={pathname === '/manutencao'} label="Manutenção" />
          <Link to="/agendar" className="btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <CalendarClock size={18} /> Agendar agora
          </Link>
          {token ? (
            <button
              className="btn btn-secondary"
              style={{ borderRadius: 10, paddingInline: 12 }}
              onClick={logout}
              title={phone ?? 'Sair'}
            >
              Sair
            </button>
          ) : (
            <NavLink to="/login" active={pathname === '/login'} label="Login" />
          )}
        </nav>
      </div>
    </header>
  )
}

const NavLink = ({ to, label, active }: { to: string; label: string; active: boolean }) => (
  <Link
    to={to}
    style={{
      color: active ? 'var(--accent)' : 'var(--muted)',
      fontWeight: active ? 700 : 500,
      borderBottom: active ? '2px solid var(--accent)' : '2px solid transparent',
      paddingBottom: 4,
    }}
  >
    {label}
  </Link>
)
