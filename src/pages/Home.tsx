import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export const Home = () => (
  <>
    <Hero />
    <Services />
    <section style={{ padding: '24px 0 72px' }}>
      <div className="container card glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div className="section-title" style={{ marginBottom: 6 }}>Pronto para agendar?</div>
          <div className="section-subtitle" style={{ marginBottom: 0 }}>Slots já evitam almoço e conflitos automaticamente.</div>
        </div>
        <Link to="/agendar" className="btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          Abrir agenda <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </>
)
