import { useEffect, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { confirmBooking } from '../api/booking'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { format } from 'date-fns'

type StoredBooking = {
  booking_id: string
  professional_id: string
  date: string
  start_time: string
  end_time?: string
}

export const Confirm = () => {
  const [lastBooking, setLastBooking] = useState<StoredBooking | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('navalha.lastBooking')
    if (stored) {
      try {
        setLastBooking(JSON.parse(stored))
      } catch {
        setLastBooking(null)
      }
    }
  }, [])

  const mutation = useMutation({
    mutationFn: (id: string) => confirmBooking(id),
    onSuccess: () => {
      localStorage.removeItem('navalha.lastBooking')
    },
  })

  if (!lastBooking) {
    return (
      <section style={{ padding: '48px 0' }}>
        <div className="container card" style={{ display: 'grid', gap: 12 }}>
          <div className="section-title" style={{ margin: 0 }}>
            Nenhum agendamento recente
          </div>
          <div className="section-subtitle" style={{ margin: 0 }}>
            Faça um agendamento para confirmar em seguida.
          </div>
        </div>
      </section>
    )
  }

  const formattedHour = `${format(new Date(lastBooking.start_time), 'dd/MM')} · ${format(
    new Date(lastBooking.start_time),
    'HH:mm'
  )}`

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container card" style={{ display: 'grid', gap: 14 }}>
        <div className="section-title" style={{ margin: 0 }}>
          Confirmar agendamento
        </div>
        <div className="section-subtitle" style={{ margin: 0 }}>
          Revise os dados abaixo e confirme.
        </div>

        <div className="glass" style={{ display: 'grid', gap: 6 }}>
          <div><strong>Profissional:</strong> {lastBooking.professional_id}</div>
          <div><strong>Data/Hora:</strong> {formattedHour}</div>
          <div><strong>ID:</strong> {lastBooking.booking_id}</div>
        </div>

        <button
          className="btn"
          type="button"
          onClick={() => mutation.mutate(lastBooking.booking_id)}
          disabled={mutation.isPending}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
        >
          {mutation.isPending ? <Loader2 className="spin" size={18} /> : <CheckCircle2 size={18} />}
          Confirmar
        </button>
        {mutation.isSuccess && <span style={{ color: 'var(--accent-2)' }}>Agendamento confirmado!</span>}
        {mutation.isError && <span style={{ color: '#ff9d9d' }}>Não foi possível confirmar agora. Tente novamente.</span>}
      </div>
    </section>
  )
}
