import { Clock } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { formatDecimal, parseNumber } from '../domain/format'

interface FieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function TextField({ label, value, onChange, placeholder }: FieldProps) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="control">
        <input
          id={id}
          type="text"
          autoComplete="off"
          maxLength={60}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  )
}

interface NumberFieldProps extends FieldProps {
  prefix?: string
  suffix?: ReactNode
  /** Formata com duas casas decimais ao sair do campo. */
  money?: boolean
  className?: string
}

export function NumberField({
  label,
  value,
  onChange,
  placeholder,
  prefix,
  suffix,
  money,
  className = '',
}: NumberFieldProps) {
  const id = useId()
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>{label}</label>
      <div className="control">
        {prefix && <span className="affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={12}
          value={value}
          placeholder={placeholder}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ''))}
          onBlur={() => money && onChange(formatDecimal(parseNumber(value)))}
        />
        {suffix && <span className="affix">{suffix}</span>}
      </div>
    </div>
  )
}

export interface Duration {
  hours: string
  minutes: string
}

export const EMPTY_DURATION: Duration = { hours: '', minutes: '' }

export const toMinutes = ({ hours, minutes }: Duration) => Number(hours) * 60 + Number(minutes)

interface DurationFieldProps {
  label: string
  value: Duration
  onChange: (value: Duration) => void
}

export function DurationField({ label, value, onChange }: DurationFieldProps) {
  const id = useId()
  const digits = (text: string) => text.replace(/\D/g, '')

  // 90 min vira 1 h 30 min ao sair do campo.
  const carryMinutes = () => {
    if (Number(value.minutes) < 60) return
    const total = toMinutes(value)
    onChange({ hours: String(Math.floor(total / 60)), minutes: String(total % 60).padStart(2, '0') })
  }

  return (
    <div className="field" role="group" aria-labelledby={id}>
      <span className="field-label" id={id}>
        {label}
      </span>
      <div className="control duration">
        <Clock className="affix-icon" aria-hidden="true" />
        <label>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            aria-label="Horas"
            placeholder="0"
            value={value.hours}
            onFocus={(e) => e.target.select()}
            onChange={(e) => onChange({ ...value, hours: digits(e.target.value) })}
          />
          <span className="affix">h</span>
        </label>
        <label>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            aria-label="Minutos"
            placeholder="00"
            value={value.minutes}
            onFocus={(e) => e.target.select()}
            onChange={(e) => onChange({ ...value, minutes: digits(e.target.value) })}
            onBlur={carryMinutes}
          />
          <span className="affix">min</span>
        </label>
      </div>
    </div>
  )
}
