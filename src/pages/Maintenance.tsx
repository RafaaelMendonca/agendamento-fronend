import { useMutation } from '@tanstack/react-query'
import { expirePending } from '../api/booking'
import { Loader2, Sparkles } from 'lucide-react'

export const Maintenance = () => {
  const mutation = useMutation({ mutationFn: expirePending })

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container grid" style={{ gap: 18 }}>
        <div>
          <div className="section-title">Manutenção</div>
          <div className="section-subtitle">Força a rotina de expirar agendamentos pendentes (rota /maintenance/expire).</div>
        </div>

        <div className="card" style={{ display: 'grid', gap: 12 }}>
          <p style={{ color: 'var(--muted)', margin: 0 }}>
            Útil em homologação quando o timer não está ativo. A API responde com a contagem de bookings expirados.
          </p>
          <button
            className="btn"
            type="button"
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            {mutation.isPending ? <Loader2 className="spin" size={18} /> : <Sparkles size={18} />}
            Rodar expiração
          </button>

          {mutation.isSuccess && (
            <div className="glass" style={{ color: 'var(--accent-2)', fontWeight: 700 }}>
              Expirados: {mutation.data.expired}
            </div>
          )}
          {mutation.isError && <div style={{ color: '#ff9d9d' }}>Erro ao processar.</div>}
        </div>
      </div>
    </section>
  )
}
