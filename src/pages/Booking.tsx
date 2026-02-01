import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { addHours, addDays } from 'date-fns'
import { createBooking, getSlots, type Slot } from '../api/booking'
import { SlotSelector } from '../components/SlotSelector'
import { Loader2, CheckCircle } from 'lucide-react'

const professionals = [
  { id: 'global', name: 'Equipe (padrão)' },
  { id: 'barbeiro-1', name: 'Barbeiro 1' },
  { id: 'barbeiro-2', name: 'Barbeiro 2' },
]

export const Booking = () => {
  const [professionalId, setProfessionalId] = useState(professionals[0].id)
  // Começamos por amanhã para evitar que o horário atual fique fora da janela (08-12 / 14-19) ou a regra de +30min.
  const [date, setDate] = useState(() => addDays(new Date(), 1).toISOString().slice(0, 10))
  const [slotStart, setSlotStart] = useState<string | undefined>()
  const [customerId, setCustomerId] = useState('')
  const [notes, setNotes] = useState('')
  const [success, setSuccess] = useState<string | null>(null)
  const [lastPing, setLastPing] = useState<{ ok: boolean; at: Date } | null>(null)

  const { data: slots, isLoading, refetch, isFetching, isError, error, isSuccess } = useQuery<Slot[]>({
    queryKey: ['slots', professionalId, date],
    queryFn: () => getSlots({ professional_id: professionalId || 'global', date }),
    initialData: [],
  })

  useEffect(() => {
    if (isSuccess) setLastPing({ ok: true, at: new Date() })
    else if (isError) setLastPing({ ok: false, at: new Date() })
  }, [isSuccess, isError])

  const mutation = useMutation({
    mutationFn: createBooking,
    onSuccess: (data) => {
      setSuccess('Agendamento criado e aguardando confirmação.')
      setSlotStart(undefined)
      refetch()
      const payload = {
        booking_id: data.booking_id,
        professional_id: professionalId,
        date,
        start_time: slotStart,
        end_time: endTime,
      }
      const existing = localStorage.getItem('navalha.pendingBookings')
      const list: typeof payload[] = existing ? JSON.parse(existing) : []
      localStorage.setItem('navalha.pendingBookings', JSON.stringify([payload, ...list].slice(0, 5)))
    },
  })

  const endTime = useMemo(() => {
    if (!slotStart) return undefined
    // slotStart vem sem timezone; tratamos como UTC para manter alinhado ao backend (naive UTC)
    const utcEnd = addHours(new Date(`${slotStart}Z`), 1).toISOString().replace('Z', '')
    return utcEnd
  }, [slotStart])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!slotStart || !customerId) return
    mutation.mutate({
      customer_id: customerId,
      professional_id: professionalId || 'global',
      start_time: slotStart, // permanece sem timezone conforme resposta de /booking/slots
      end_time: endTime!,
      notes,
    })
  }

  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container grid" style={{ gap: 20 }}>
        <div>
          <div className="section-title">Agendar horário</div>
          <div className="section-subtitle">Selecione profissional (opcional), data e um slot de 1h livre.</div>
        </div>

        <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: 18 }}>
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
              Data (UTC)
              <input type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
              Cliente / ID
              <input value={customerId} onChange={(e) => setCustomerId(e.target.value)} placeholder="Nome ou ID do cliente" />
            </label>
            <label>
              Observações
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ex.: Degradê + barba" />
            </label>
          </div>

          <div className="glass">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ fontWeight: 700 }}>Horários disponíveis</div>
              {(isLoading || isFetching) && <Loader2 className="spin" size={18} />}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, color: 'var(--muted)', fontSize: '0.9rem' }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  display: 'inline-block',
                  background: lastPing?.ok ? '#6fb08f' : 'rgba(255,115,115,0.8)',
                  boxShadow: `0 0 0 6px ${lastPing?.ok ? 'rgba(111,176,143,0.2)' : 'rgba(255,115,115,0.2)'}`,
                }}
              />
              <span>
                {lastPing
                  ? lastPing.ok
                    ? `Online • atualizado ${lastPing.at.toLocaleTimeString()}`
                    : `Sem resposta • última tentativa ${lastPing.at.toLocaleTimeString()}`
                  : 'Aguardando primeira resposta...'}
              </span>
              <button className="btn btn-secondary" type="button" onClick={() => refetch()} style={{ padding: '6px 10px' }}>
                Verificar agora
              </button>
            </div>
            <p style={{ color: 'var(--muted)', marginTop: 0, marginBottom: 12, fontSize: '0.95rem' }}>
              Grade: 08h–12h e 14h–19h (UTC), apenas horários a partir de +30min do momento atual.
            </p>
            {isError ? (
              <div style={{ color: '#ff9d9d' }}>
                Não conseguimos falar com o sistema agora. Verifique sua conexão ou tente novamente.
                {error instanceof Error && (
                  <div style={{ color: 'var(--muted)', marginTop: 6, fontSize: '0.9rem' }}>{error.message}</div>
                )}
                <div style={{ marginTop: 10 }}>
                  <button className="btn btn-secondary" type="button" onClick={() => refetch()}>
                    Tentar novamente
                  </button>
                </div>
              </div>
            ) : (
              <>
                <SlotSelector slots={slots ?? []} selectedDate={date} selected={slotStart} onSelect={setSlotStart} />
                {!slots?.length && (
                  <p style={{ color: 'var(--muted)', marginTop: 10 }}>
                    Nenhum horário disponível. Lembre que horários a &lt; 30min ou bloqueados por pendentes não aparecem.
                    Confirmações ou a rota <code>/maintenance/expire</code> liberam os slots novamente.
                  </p>
                )}
              </>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button type="submit" className="btn" disabled={mutation.isPending || !slotStart || !customerId}>
              {mutation.isPending ? 'Agendando...' : 'Agendar'}
            </button>
            {mutation.isError && (
              <span style={{ color: '#ff9d9d' }}>
                Erro ao agendar. Verifique dados.
                {mutation.error instanceof Error && (
                  <span style={{ color: 'var(--muted)', marginLeft: 6 }}>{mutation.error.message}</span>
                )}
              </span>
            )}
            {success && (
              <span style={{ color: 'var(--accent-2)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle size={18} /> {success}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
