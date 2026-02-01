import { Scissors, Sparkles, Droplets, Bath } from 'lucide-react'

const items = [
  { icon: <Scissors />, title: 'Corte de precisão', desc: 'Degradê, tesoura ou máquina com atenção milimétrica.' },
  { icon: <Sparkles />, title: 'Navalha & acabamento', desc: 'Contorno alinhado, sobrancelha e navalhado clássico.' },
  { icon: <Droplets />, title: 'Barba completa', desc: 'Toalha quente, balm refrescante e finalização premium.' },
  { icon: <Bath />, title: 'Relax & care', desc: 'Linha de skincare rápido para quem precisa voltar ao jogo.' },
]

export const Services = () => (
  <section style={{ padding: '32px 0 16px' }}>
    <div className="container">
      <div className="section-title">Assinatura da casa</div>
      <div className="section-subtitle">Monte os serviços que quiser — os cards aceitam ícones e textos curtos.</div>
      <div className="grid services-grid">
        {items.map((item) => (
          <div key={item.title} className="card glass" style={{ display: 'grid', gap: 8 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'rgba(243,178,58,0.1)', color: 'var(--accent)' }}>
              {item.icon}
            </div>
            <div style={{ fontWeight: 700 }}>{item.title}</div>
            <div style={{ color: 'var(--muted)' }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)
