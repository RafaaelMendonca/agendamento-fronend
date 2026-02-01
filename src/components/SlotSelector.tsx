import { addHours, format, isBefore } from 'date-fns'

interface SlotSelectorProps {
  slots: { start_time: string; end_time: string }[]
  selectedDate: string
  selected?: string
  onSelect: (slotIso: string) => void
}

type DisplaySlot = {
  startLabel: string
  endLabel: string
  startKey: string
  past: boolean
  available: boolean
}

const HOURS = [...Array(4).keys()].map((h) => h + 8).concat([...Array(5).keys()].map((h) => h + 14)) // 08-11 e 14-18

export const SlotSelector = ({ slots, selectedDate, selected, onSelect }: SlotSelectorProps) => {
  const now = new Date()
  const todayIso = now.toISOString().slice(0, 10)
  const availableByHour = new Map<number, string>()
  slots.forEach((s) => {
    const hour = new Date(`${s.start_time}Z`).getUTCHours()
    availableByHour.set(hour, s.start_time)
  })

  const displaySlots: DisplaySlot[] = HOURS.map((hour) => {
    const start = new Date(`${selectedDate}T${String(hour).padStart(2, '0')}:00:00`)
    const end = addHours(start, 1)
    const past = selectedDate === todayIso ? isBefore(end, now) : false
    const available = availableByHour.has(hour)
    const startKey = availableByHour.get(hour) ?? start.toISOString().replace('Z', '')
    return {
      startLabel: format(start, 'HH:mm'),
      endLabel: format(end, 'HH:mm'),
      startKey,
      past,
      available,
    }
  })

  return (
    <div className="slot-grid">
      {displaySlots.map((slot) => {
        const label = `${slot.startLabel} — ${slot.endLabel}`
        const disabled = slot.past || !slot.available
        return (
          <button
            type="button"
            key={slot.startKey}
            className={`slot ${selected === slot.startKey ? 'selected' : ''} ${
              slot.past ? 'slot-past' : !slot.available ? 'slot-disabled' : ''
            }`}
            onClick={() => !disabled && onSelect(slot.startKey)}
            disabled={disabled}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
