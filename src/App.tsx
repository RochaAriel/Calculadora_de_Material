import {
  BriefcaseBusiness,
  CircleHelp,
  Layers,
  Moon,
  Package,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  Zap,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { copyText } from './clipboard'
import { DurationField, EMPTY_DURATION, NumberField, TextField, toMinutes } from './components/Fields'
import { FilamentPicker } from './components/FilamentPicker'
import { HelpDialog } from './components/HelpDialog'
import { Logo } from './components/Illustrations'
import { ResultCard } from './components/ResultCard'
import { FILAMENTS, type FilamentId } from './domain/filaments'
import { formatCurrency, formatDecimal, parseNumber } from './domain/format'
import { calculatePricing } from './domain/pricing'

const INITIAL_FORM = {
  filament: 'pla' as FilamentId,
  prices: Object.fromEntries(
    FILAMENTS.map(({ id, pricePerKg }) => [id, formatDecimal(pricePerKg)]),
  ) as Record<FilamentId, string>,
  pieceName: '',
  color: '',
  weight: '',
  printTime: EMPTY_DURATION,
  energyPerHour: '2,00',
  laborTime: EMPTY_DURATION,
  laborPerHour: '50,00',
  packaging: '0,00',
  markup: 100,
}

type Form = typeof INITIAL_FORM

export function App() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const [resultVisible, setResultVisible] = useState(true)
  const help = useRef<HTMLDialogElement>(null)
  const resultCard = useRef<HTMLElement>(null)

  const set =
    <K extends keyof Form>(key: K) =>
    (value: Form[K]) =>
      setForm((current) => ({ ...current, [key]: value }))

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  // No celular, a barra fixa com o preço some quando o resultado entra na tela.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setResultVisible(entry.isIntersecting), {
      rootMargin: '0px 0px -120px',
    })
    observer.observe(resultCard.current!)
    return () => observer.disconnect()
  }, [])

  const result = calculatePricing({
    pricePerKg: parseNumber(form.prices[form.filament]),
    weightGrams: parseNumber(form.weight),
    printMinutes: toMinutes(form.printTime),
    energyPerHour: parseNumber(form.energyPerHour),
    laborMinutes: toMinutes(form.laborTime),
    laborPerHour: parseNumber(form.laborPerHour),
    packaging: parseNumber(form.packaging),
    markupPercent: form.markup,
  })

  const copySummary = () => {
    const filament = FILAMENTS.find(({ id }) => id === form.filament)!
    return copyText(
      [
        form.pieceName.trim() || 'Peça 3D',
        `Material: ${[filament.name, form.color.trim()].filter(Boolean).join(' ')}, ${form.weight || 0} g`,
        '',
        `Filamento: ${formatCurrency(result.filament)}`,
        `Impressão (energia): ${formatCurrency(result.energy)}`,
        `Mão de obra: ${formatCurrency(result.labor)}`,
        `Embalagem: ${formatCurrency(result.packaging)}`,
        `Custo total: ${formatCurrency(result.totalCost)}`,
        '',
        `Ganho (${form.markup}%): ${formatCurrency(result.profit)}`,
        `Preço de venda: ${formatCurrency(result.salePrice)}`,
      ].join('\n'),
    )
  }

  return (
    <>
      <header className="topbar">
        <div className="container">
          <Logo />
          <nav>
            <button type="button" className="link-button" onClick={() => help.current?.showModal()}>
              <CircleHelp aria-hidden="true" />
              Como funciona
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={dark ? 'Usar tema claro' : 'Usar tema escuro'}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        <div className="page-head">
          <h1>Calculadora de impressão 3D</h1>
          <button
            type="button"
            className="secondary"
            aria-label="Limpar campos"
            onClick={() => setForm(INITIAL_FORM)}
          >
            <RotateCcw aria-hidden="true" />
            <div>
              Limpar<span> campos</span>
            </div>
          </button>
        </div>

        <div className="layout">
          <div className="card form">
            <section>
              <h2>
                <Layers aria-hidden="true" />
                Filamento
              </h2>
              <FilamentPicker
                selected={form.filament}
                prices={form.prices}
                onSelect={set('filament')}
              />
              <div className="fields">
                <TextField
                  label="Nome da peça"
                  placeholder="Ex.: Funko casal"
                  value={form.pieceName}
                  onChange={set('pieceName')}
                />
                <TextField
                  label="Cor do filamento"
                  placeholder="Ex.: Branco"
                  value={form.color}
                  onChange={set('color')}
                />
                <NumberField
                  label="Preço por kg"
                  prefix="R$"
                  money
                  value={form.prices[form.filament]}
                  onChange={(price) => set('prices')({ ...form.prices, [form.filament]: price })}
                />
                <NumberField
                  label="Peso utilizado"
                  suffix="g"
                  placeholder="0"
                  value={form.weight}
                  onChange={set('weight')}
                />
              </div>
            </section>

            <section>
              <h2>
                <SlidersHorizontal aria-hidden="true" />
                Produção
              </h2>
              <div className="fields">
                <DurationField
                  label="Tempo de impressão"
                  value={form.printTime}
                  onChange={set('printTime')}
                />
                <NumberField
                  label="Energia por hora"
                  prefix="R$"
                  suffix={<Zap aria-hidden="true" />}
                  money
                  value={form.energyPerHour}
                  onChange={set('energyPerHour')}
                />
                <DurationField
                  label="Tempo de trabalho (pintura)"
                  value={form.laborTime}
                  onChange={set('laborTime')}
                />
                <NumberField
                  label="Mão de obra por hora"
                  prefix="R$"
                  suffix={<BriefcaseBusiness aria-hidden="true" />}
                  money
                  value={form.laborPerHour}
                  onChange={set('laborPerHour')}
                />
                <NumberField
                  className="wide"
                  label="Custo da embalagem"
                  prefix="R$"
                  suffix={<Package aria-hidden="true" />}
                  money
                  value={form.packaging}
                  onChange={set('packaging')}
                />
              </div>
            </section>
          </div>

          <ResultCard
            ref={resultCard}
            result={result}
            markup={form.markup}
            onMarkupChange={set('markup')}
            onCopy={copySummary}
          />
        </div>
      </main>

      {!resultVisible && (
        <a className="mobile-price" href="#resultado">
          <span>Preço de venda</span>
          <strong>{formatCurrency(result.salePrice)}</strong>
        </a>
      )}

      <HelpDialog ref={help} />
    </>
  )
}
