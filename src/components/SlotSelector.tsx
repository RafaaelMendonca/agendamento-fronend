import { format, parseISO } from 'date-fns'

interface SlotSelectorProps {
  slots: { start_time: string; end_time: string }[]
  selected?: string
  onSelect: (slotIso: string) => void
}

export const SlotSelector = ({ slots, selected, onSelect }: SlotSelectorProps) => {
  if (!slots.length) return <div style={{ color: 'var(--muted)' }}>Nenhum horário disponível para este dia.</div>

  return (
    <div className="slot-grid">
      {slots.map((slot) => {
        const label = `${format(parseISO(slot.start_time), 'HH:mm')} — ${format(parseISO(slot.end_time), 'HH:mm')}`
        return (
          <button
            type="button"
            key={slot.start_time}
            className={`slot ${selected === slot.start_time ? 'selected' : ''}`}
            onClick={() => onSelect(slot.start_time)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
