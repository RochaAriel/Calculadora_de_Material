import { Check, Copy, Info, TrendingUp } from 'lucide-react'
import { useEffect, useState, type CSSProperties, type Ref } from 'react'
import { formatCurrency } from '../domain/format'
import type { PricingResult } from '../domain/pricing'
import { WireVase } from './Illustrations'

const SLIDER_MAX = 300
const MARKUP_MAX = 999

interface Props {
  ref?: Ref<HTMLElement>
  result: PricingResult
  markup: number
  onMarkupChange: (value: number) => void
  onCopy: () => Promise<boolean>
}

export function ResultCard({ ref, result, markup, onMarkupChange, onCopy }: Props) {
  const [showInfo, setShowInfo] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'done' | 'error'>('idle')

  useEffect(() => {
    if (copyStatus === 'idle') return
    const timer = setTimeout(() => setCopyStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [copyStatus])

  const costs = [
    { label: 'Filamento', value: result.filament, color: 'var(--c-filament)' },
    { label: 'Impressão (energia)', value: result.energy, color: 'var(--c-energy)' },
    { label: 'Mão de obra', value: result.labor, color: 'var(--c-labor)' },
    { label: 'Embalagem', value: result.packaging, color: 'var(--c-packaging)' },
  ]
  const sliderValue = Math.min(markup, SLIDER_MAX)

  return (
    <section className="card result" id="resultado" ref={ref} aria-label="Resultado">
      <div className="price">
        <WireVase />
        <p>Preço de venda sugerido</p>
        <output className="price-value">{formatCurrency(result.salePrice)}</output>
        <span className="profit">
          <TrendingUp aria-hidden="true" />
          Lucro de {formatCurrency(result.profit)}
        </span>
      </div>

      <div className="result-body">
        <h2>Composição dos custos</h2>
        <div className="cost-bar" aria-hidden="true">
          {costs
            .filter((cost) => cost.value > 0)
            .map((cost) => (
              <span key={cost.label} style={{ flexGrow: cost.value, background: cost.color }} />
            ))}
        </div>
        <dl className="costs">
          {costs.map((cost) => (
            <div key={cost.label}>
              <dt>
                <i style={{ background: cost.color }} />
                {cost.label}
              </dt>
              <dd>{formatCurrency(cost.value)}</dd>
            </div>
          ))}
          <div className="total">
            <dt>Custo total</dt>
            <dd>{formatCurrency(result.totalCost)}</dd>
          </div>
        </dl>

        <div className="markup-head">
          <label htmlFor="markup">Ganho sobre o custo</label>
          <button
            type="button"
            className="info"
            aria-label="O que é ganho sobre o custo?"
            aria-expanded={showInfo}
            onClick={() => setShowInfo(!showInfo)}
          >
            <Info aria-hidden="true" />
          </button>
          <span className="markup-input">
            <input
              id="markup"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={markup}
              onFocus={(e) => e.target.select()}
              onChange={(e) =>
                onMarkupChange(Math.min(Number(e.target.value.replace(/\D/g, '')), MARKUP_MAX))
              }
            />
            %
          </span>
        </div>
        {showInfo && (
          <p className="info-text">
            Percentual somado ao custo total. Com 100%, o preço de venda é o dobro do custo.
          </p>
        )}
        <input
          type="range"
          className="slider"
          min={0}
          max={SLIDER_MAX}
          step={5}
          value={sliderValue}
          aria-label="Ajustar ganho sobre o custo"
          aria-valuetext={`${markup}%`}
          style={{ '--fill': sliderValue / SLIDER_MAX } as CSSProperties}
          onChange={(e) => onMarkupChange(Number(e.target.value))}
        />
        <div className="ticks" aria-hidden="true">
          {[0, 100, 200, 300].map((tick) => (
            <span key={tick}>{tick}%</span>
          ))}
        </div>

        <button
          type="button"
          className="primary"
          onClick={async () => setCopyStatus((await onCopy()) ? 'done' : 'error')}
        >
          {copyStatus === 'done' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span aria-live="polite">
            {copyStatus === 'done'
              ? 'Resumo copiado'
              : copyStatus === 'error'
                ? 'Não foi possível copiar'
                : 'Copiar resumo'}
          </span>
        </button>
      </div>
    </section>
  )
}
