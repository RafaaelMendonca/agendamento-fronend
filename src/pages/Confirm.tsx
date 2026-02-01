import { useEffect, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { confirmBooking } from '../api/booking'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { format } from 'date-fns'
import { useAuth } from '../context/AuthContext'
import { pendingKey } from '../utils/storage'

type StoredBooking = {
  booking_id: string
  professional_id: string
  date: string
  start_time: string
  end_time?: string
}

export const Confirm = () => {
  const { userId, phone } = useAuth()
  const [pending, setPending] = useState<StoredBooking[]>([])

  const storageKey = useMemo(() => pendingKey(userId, phone), [userId, phone])

  useEffect(() => {
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      try {
        setPending(JSON.parse(stored))
      } catch {
        setPending([])
      }
    }
  }, [storageKey])

  const mutation = useMutation({
    mutationFn: (id: string) => confirmBooking(id),
    onSuccess: (_, id) => {
      setPending((prev) => {
        const next = prev.filter((p) => p.booking_id !== id)
        localStorage.setItem(storageKey, JSON.stringify(next))
        return next
      })
    },
  })

  if (!pending.length) {
    return (
      <section style={{ padding: '48px 0' }}>
        <div className="container card" style={{ display: 'grid', gap: 12 }}>
          <div className="section-title" style={{ margin: 0 }}>
            Nenhum agendamento pendente
          </div>
          <div className="section-subtitle" style={{ margin: 0 }}>
            Agende um horário para confirmar em seguida.
          </div>
        </div>
      </section>
    )
  }

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container card" style={{ display: 'grid', gap: 14 }}>
        <div className="section-title" style={{ margin: 0 }}>
          Confirmar agendamentos
        </div>
        <div className="section-subtitle" style={{ margin: 0 }}>
          Toque em confirmar para cada agendamento abaixo. Após confirmar, ele some da lista.
        </div>

        <div className="grid" style={{ gap: 10 }}>
          {pending.map((item) => {
            const formattedHour = `${format(new Date(item.start_time), 'dd/MM')} · ${format(
              new Date(item.start_time),
              'HH:mm'
            )}`
            const isThisPending = mutation.variables === item.booking_id && mutation.isPending
            return (
              <div key={item.booking_id} className="glass" style={{ display: 'grid', gap: 6, alignItems: 'center' }}>
                <div><strong>Profissional:</strong> {item.professional_id}</div>
                <div><strong>Data/Hora:</strong> {formattedHour}</div>
                <div><strong>ID:</strong> {item.booking_id}</div>
                <button
                  className="btn"
                  type="button"
                  onClick={() => mutation.mutate(item.booking_id)}
                  disabled={mutation.isPending}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, width: 'fit-content' }}
                >
                  {isThisPending ? <Loader2 className="spin" size={18} /> : <CheckCircle2 size={18} />}
                  Confirmar
                </button>
              </div>
            )
          })}
        </div>

        {mutation.isError && <span style={{ color: '#ff9d9d' }}>Não foi possível confirmar agora. Tente novamente.</span>}
        {mutation.isSuccess && pending.length === 0 && (
          <span style={{ color: 'var(--accent-2)' }}>Todos os agendamentos foram confirmados.</span>
        )}
      </div>
    </section>
  )
}
