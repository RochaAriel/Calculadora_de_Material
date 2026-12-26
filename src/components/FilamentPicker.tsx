import { Check } from 'lucide-react'
import { FILAMENTS, type FilamentId } from '../domain/filaments'
import { formatCurrency, parseNumber } from '../domain/format'
import { Spool } from './Illustrations'

interface Props {
  selected: FilamentId
  prices: Record<FilamentId, string>
  onSelect: (id: FilamentId) => void
}

export function FilamentPicker({ selected, prices, onSelect }: Props) {
  return (
    <fieldset className="filaments">
      <legend className="sr-only">Tipo de filamento</legend>
      {FILAMENTS.map(({ id, name, color }) => (
        <label key={id} className="filament">
          <input
            type="radio"
            name="filament"
            className="sr-only"
            checked={selected === id}
            onChange={() => onSelect(id)}
          />
          <Spool color={color} />
          <span className="filament-text">
            <strong>{name}</strong>
            <small>{formatCurrency(parseNumber(prices[id])).replace(',00', '')}/kg</small>
          </span>
          <span className="radio-mark" aria-hidden="true">
            <Check />
          </span>
        </label>
      ))}
    </fieldset>
  )
}
