import { format, isBefore, parseISO } from 'date-fns'
import { useMemo } from 'react'

interface SlotSelectorProps {
  slots: { start_time: string; end_time: string }[]
  selected?: string
  onSelect: (slotIso: string) => void
}

export const SlotSelector = ({ slots, selected, onSelect }: SlotSelectorProps) => {
  const now = useMemo(() => new Date(), [])
  if (!slots.length) return <div style={{ color: 'var(--muted)' }}>Nenhum horário disponível para este dia.</div>

  return (
    <div className="slot-grid">
      {slots.map((slot) => {
        const start = parseISO(slot.start_time)
        const isPast = isBefore(start, now)
        const label = `${format(start, 'HH:mm')} — ${format(parseISO(slot.end_time), 'HH:mm')}`
        return (
          <button
            type="button"
            key={slot.start_time}
            className={`slot ${selected === slot.start_time ? 'selected' : ''} ${isPast ? 'slot-disabled' : ''}`}
            onClick={() => !isPast && onSelect(slot.start_time)}
            disabled={isPast}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
