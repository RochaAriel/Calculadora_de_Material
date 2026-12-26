const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const decimal = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatCurrency = (value: number) => currency.format(value).replace(/\u00a0/g, ' ')
export const formatDecimal = (value: number) => decimal.format(value)

/** Lê números digitados no padrão brasileiro: "1.234,56", "2,5", "2.5" e "1.200". */
export function parseNumber(text: string): number {
  let normalized = text.trim()
  if (normalized.includes(',')) {
    normalized = normalized.replace(/\./g, '').replace(',', '.')
  } else if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(normalized)) {
    normalized = normalized.replace(/\./g, '')
  }
  const value = Number.parseFloat(normalized)
  return Number.isFinite(value) && value > 0 ? value : 0
}
