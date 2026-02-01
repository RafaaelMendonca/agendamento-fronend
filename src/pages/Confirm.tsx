import { useMutation } from '@tanstack/react-query'
import { confirmBooking } from '../api/booking'
import { useState } from 'react'
import { CheckCircle2, Loader2, LockKeyhole } from 'lucide-react'

export const Confirm = () => {
  const [bookingId, setBookingId] = useState('')
  const mutation = useMutation({
    mutationFn: (id: string) => confirmBooking(id),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!bookingId.trim()) return
    mutation.mutate(bookingId.trim())
  }

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container grid" style={{ gap: 18 }}>
        <div>
          <div className="section-title">Confirmar agendamento</div>
          <div className="section-subtitle">
            Digite o código do seu agendamento para confirmar. Você recebe este código ao concluir o agendamento.
          </div>
        </div>

        <form className="card glass" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <label>
            Código do agendamento
            <input
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Ex.: 3f9d1c2a-..."
              required
            />
          </label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button className="btn" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="spin" size={18} /> : <LockKeyhole size={18} />}
              Confirmar
            </button>
            {mutation.isSuccess && (
              <span style={{ color: 'var(--accent-2)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={18} /> Agendamento confirmado!
              </span>
            )}
            {mutation.isError && <span style={{ color: '#ff9d9d' }}>Não encontramos esse código ou já expirou.</span>}
          </div>
        </form>
      </div>
    </section>
  )
}
