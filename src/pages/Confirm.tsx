import { useEffect, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { confirmBooking, cancelBooking } from '../api/booking'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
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
  const [cancelTarget, setCancelTarget] = useState<StoredBooking | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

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
      setErrorMsg(null)
      setPending((prev) => {
        const next = prev.filter((p) => p.booking_id !== id)
        localStorage.setItem(storageKey, JSON.stringify(next))
        return next
      })
    },
    onError: () => {
      setErrorMsg('Não foi possível confirmar agora. Tente novamente.')
    },
  })

  const cancelMutation = useMutation({
    mutationFn: (id: string) => cancelBooking(id),
    onSuccess: (_, id) => {
      setErrorMsg(null)
      setPending((prev) => {
        const next = prev.filter((p) => p.booking_id !== id)
        localStorage.setItem(storageKey, JSON.stringify(next))
        return next
      })
      setCancelTarget(null)
    },
    onError: () => {
      setErrorMsg('Não foi possível cancelar agora. Tente novamente.')
      setCancelTarget(null)
    },
  })

  const handleConfirm = (id: string) => {
    mutation.mutate(id)
  }

  const handleCancel = (item: StoredBooking) => {
    setCancelTarget(null)
    cancelMutation.mutate(item.booking_id)
  }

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
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-green"
                    type="button"
                    onClick={() => handleConfirm(item.booking_id)}
                    disabled={mutation.isPending || cancelMutation.isPending}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8, width: 'fit-content' }}
                  >
                    {isThisPending ? <Loader2 className="spin" size={18} /> : <CheckCircle2 size={18} />}
                    Confirmar
                  </button>
                  <button
                    className="btn btn-red"
                    type="button"
                    onClick={() => setCancelTarget(item)}
                    disabled={cancelMutation.isPending || mutation.isPending}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8, width: 'fit-content' }}
                  >
                    <XCircle size={18} /> Cancelar
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {errorMsg && <span style={{ color: '#ff9d9d' }}>{errorMsg}</span>}
        {mutation.isSuccess && pending.length === 0 && (
          <span style={{ color: 'var(--accent-2)' }}>Todos os agendamentos foram confirmados.</span>
        )}
      </div>

      {cancelTarget && (
        <Modal onClose={() => setCancelTarget(null)} onConfirm={() => handleCancel(cancelTarget)}>
          <div style={{ display: 'grid', gap: 10 }}>
            <div className="section-title" style={{ margin: 0, fontSize: '1.2rem' }}>
              Cancelar agendamento?
            </div>
            <div style={{ color: 'var(--muted)' }}>
              Profissional: {cancelTarget.professional_id} <br />
              Horário: {format(new Date(cancelTarget.start_time), 'dd/MM HH:mm')}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" type="button" onClick={() => setCancelTarget(null)}>
                Manter
              </button>
              <button className="btn btn-red" type="button" onClick={() => handleCancel(cancelTarget)}>
                Excluir
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}

const Modal = ({
  children,
  onClose,
  onConfirm,
}: {
  children: React.ReactNode
  onClose: () => void
  onConfirm: () => void
}) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Enter') {
        e.preventDefault()
        onConfirm()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose, onConfirm])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}
