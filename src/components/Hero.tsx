import type { ReactNode } from 'react'
import { BadgeCheck, Clock3, ShieldHalf } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Hero = () => (
  <section className="hero">
    <div className="container hero-grid">
      <div className="hero-card card">
        <div className="eyebrow">Barbearia • Agenda inteligente</div>
        <h1 className="headline">Seu horário na barbearia, sem espera.</h1>
        <p style={{ color: 'var(--muted)', maxWidth: 520, lineHeight: 1.6 }}>
          Escolha o melhor horário, confirme rápido e chegue só para ser atendido. Agenda online pensada para clientes de
          barbearias modernas.
        </p>
        <div className="hero-actions">
          <Link to="/agendar" className="btn">
            Agendar agora
          </Link>
          <Link to="/confirmar" className="btn btn-secondary">
            Confirmar agendamento
          </Link>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap', color: 'var(--muted)' }}>
          <HeroChip icon={<Clock3 size={18} />} text="Horários garantidos sem fila" />
          <HeroChip icon={<BadgeCheck size={18} />} text="Confirmação rápida" />
          <HeroChip icon={<ShieldHalf size={18} />} text="Pagamentos e confirmação seguras" />
        </div>
      </div>
    </div>
  </section>
)

const HeroChip = ({ icon, text }: { icon: ReactNode; text: string }) => (
  <div className="badge">
    {icon}
    {text}
  </div>
)
