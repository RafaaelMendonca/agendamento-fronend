import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { addHours, format, formatISO } from 'date-fns'
import { confirmBooking, getOccupied } from '../api/booking'
import { Loader2, CheckSquare } from 'lucide-react'

const professionals = [
  { id: 'barbeiro-1', name: 'Diego Torres' },
  { id: 'barbeiro-2', name: 'Mara Souza' },
  { id: 'barbeiro-3', name: 'Igor Pires' },
]

export const Dashboard = () => {
  const [professionalId, setProfessionalId] = useState(professionals[0].id)
  const [rangeStart, setRangeStart] = useState(() => new Date().toISOString().slice(0, 10))
  const [rangeEnd, setRangeEnd] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10))

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['occupied', professionalId, rangeStart, rangeEnd],
    queryFn: () =>
      getOccupied({
        professional_id: professionalId,
        start_time: formatISO(new Date(rangeStart)),
        end_time: formatISO(addHours(new Date(rangeEnd), 23)),
      }),
  })

  const confirm = useMutation({
    mutationFn: confirmBooking,
    onSuccess: () => refetch(),
  })

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container grid" style={{ gap: 18 }}>
        <div>
          <div className="section-title">Dashboard do time</div>
          <div className="section-subtitle">Visualize horários ocupados e confirme agendamentos pendentes.</div>
        </div>

        <div className="card glass" style={{ display: 'grid', gap: 12 }}>
          <div className="form-grid">
            <label>
              Profissional
              <select value={professionalId} onChange={(e) => setProfessionalId(e.target.value)}>
                {professionals.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Início
              <input type="date" value={rangeStart} onChange={(e) => setRangeStart(e.target.value)} />
            </label>
            <label>
              Fim
              <input type="date" value={rangeEnd} onChange={(e) => setRangeEnd(e.target.value)} />
            </label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="btn btn-secondary" type="button" onClick={() => refetch()}>
              Atualizar
            </button>
            {isLoading && <Loader2 className="spin" size={18} />}
          </div>
        </div>

        <div className="grid" style={{ gap: 12 }}>
          {data?.map((item) => (
            <div key={item.booking_id} className="card booking-card">
              <div>
                <div style={{ fontWeight: 700 }}>{format(new Date(item.start_time), 'dd MMM, HH:mm')}</div>
                <div style={{ color: 'var(--muted)' }}>
                  {format(new Date(item.start_time), 'HH:mm')} - {format(new Date(item.end_time), 'HH:mm')}
                </div>
                <span
                  className={`status-chip ${
                    item.state === 'confirmado' ? 'status-confirmed' : 'status-pending'
                  }`}
                >
                  {item.state}
                </span>
              </div>
              {item.state !== 'confirmado' && (
                <button
                  className="btn"
                  type="button"
                  disabled={confirm.isPending}
                  onClick={() => confirm.mutate(item.booking_id)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <CheckSquare size={18} />
                  Confirmar
                </button>
              )}
            </div>
          ))}
          {!data?.length && <div className="card" style={{ color: 'var(--muted)' }}>Nenhum horário no intervalo.</div>}
        </div>
      </div>
    </section>
  )
}
