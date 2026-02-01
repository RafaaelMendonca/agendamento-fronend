import { addHours, format, isBefore, parseISO } from 'date-fns'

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
  const todayIso = new Date().toISOString().slice(0, 10)
  const isToday = selectedDate === todayIso

  const displaySlots: DisplaySlot[] = isToday ? buildTodaySlots(slots, selectedDate, now) : buildAvailableSlots(slots)

  if (!displaySlots.length) return <div style={{ color: 'var(--muted)' }}>Nenhum horário disponível para este dia.</div>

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

function buildAvailableSlots(slots: { start_time: string; end_time: string }[]): DisplaySlot[] {
  return slots.map((slot) => {
    const start = parseISO(slot.start_time)
    const end = parseISO(slot.end_time)
    return {
      startLabel: format(start, 'HH:mm'),
      endLabel: format(end, 'HH:mm'),
      startKey: slot.start_time,
      past: false,
      available: true,
    }
  })
}

function buildTodaySlots(slots: { start_time: string; end_time: string }[], dateStr: string, now: Date): DisplaySlot[] {
  const availableHours = new Set<number>()
  const startKeyByHour = new Map<number, string>()
  slots.forEach((s) => {
    const hour = parseISO(s.start_time).getHours()
    availableHours.add(hour)
    startKeyByHour.set(hour, s.start_time)
  })

  return HOURS.map((hour) => {
    const start = new Date(`${dateStr}T${String(hour).padStart(2, '0')}:00:00`)
    const end = addHours(start, 1)
    const past = isBefore(end, now)
    const available = availableHours.has(hour)
    return {
      startLabel: format(start, 'HH:mm'),
      endLabel: format(end, 'HH:mm'),
      startKey: startKeyByHour.get(hour) ?? `${dateStr}T${String(hour).padStart(2, '0')}:00:00`,
      past,
      available,
    }
  })
}
