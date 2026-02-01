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
      <div className="card glass" style={{ display: 'grid', gap: 16 }}>
        <div className="pill">Quadro do dia</div>
        <TimelineItem name="Horário reservado" time="08:00 - 09:00" status="confirmado" />
        <TimelineItem name="Pendente de confirmação" time="09:00 - 10:00" status="aguardando_confirmacao" />
        <TimelineItem name="Horário reservado" time="11:00 - 12:00" status="confirmado" />
        <div
          style={{
            height: 120,
            borderRadius: 14,
            border: '1px dashed var(--border)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--muted)',
            fontWeight: 600,
          }}
        >
          Espaço reservado para inserir sua foto / logo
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

const TimelineItem = ({ name, time, status }: { name: string; time: string; status: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
    <div>
      <div style={{ fontWeight: 700 }}>{name}</div>
      <div style={{ color: 'var(--muted)' }}>{time}</div>
    </div>
    <span className={`status-chip ${status === 'confirmado' ? 'status-confirmed' : 'status-pending'}`}>
      {status === 'confirmado' ? 'Confirmado' : 'Aguardando'}
    </span>
  </div>
)
