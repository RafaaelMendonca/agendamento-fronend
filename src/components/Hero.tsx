import type { ReactNode } from 'react'
import { BadgeCheck, Clock3, ShieldHalf } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Hero = () => (
  <section className="hero">
    <div className="container hero-grid">
      <div className="hero-card card">
        <div className="eyebrow">Barbearia • Agenda inteligente</div>
        <h1 className="headline">Cortes pontuais, agenda sem atrito.</h1>
        <p style={{ color: 'var(--muted)', maxWidth: 520, lineHeight: 1.6 }}>
          Gerencie horários, evite conflitos e confirme clientes em segundos. Um front focado em barbearias modernas, pronto
          para conectar na sua API.
        </p>
        <div className="hero-actions">
          <Link to="/agendar" className="btn">
            Agendar agora
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            Ver dashboard
          </Link>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap', color: 'var(--muted)' }}>
          <HeroChip icon={<Clock3 size={18} />} text="Slots de 1h sem sobreposição" />
          <HeroChip icon={<BadgeCheck size={18} />} text="Confirmação rápida" />
          <HeroChip icon={<ShieldHalf size={18} />} text="Pronto para produção" />
        </div>
      </div>
      <div
        className="card glass"
        style={{
          display: 'grid',
          gap: 16,
          alignContent: 'center',
          minHeight: 280,
          borderStyle: 'dashed',
          borderColor: 'var(--border)',
          textAlign: 'center',
          color: 'var(--muted)',
        }}
      >
        <div className="section-title" style={{ margin: 0, fontSize: '1.4rem' }}>
          Espaço reservado para sua marca
        </div>
        <div>Adicione seu logo ou foto destaque da barbearia</div>
        <Link to="/agendar" className="btn btn-secondary" style={{ justifySelf: 'center' }}>
          Começar a agendar
        </Link>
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

const TimelineItem = () => null
