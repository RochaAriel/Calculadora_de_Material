import { describe, expect, it } from 'vitest'
import { formatCurrency, parseNumber } from './format'
import { calculatePricing } from './pricing'

const funkoCasal = {
  pricePerKg: 120,
  weightGrams: 178,
  printMinutes: 11 * 60 + 30,
  energyPerHour: 2,
  laborMinutes: 0,
  laborPerHour: 50,
  packaging: 0,
  markupPercent: 100,
}

describe('calculatePricing', () => {
  it('calcula o exemplo Funko casal', () => {
    expect(calculatePricing(funkoCasal)).toEqual({
      filament: 21.36,
      energy: 23,
      labor: 0,
      packaging: 0,
      totalCost: 44.36,
      profit: 44.36,
      salePrice: 88.72,
    })
  })

  it('soma pintura e embalagem antes de aplicar o ganho', () => {
    const result = calculatePricing({ ...funkoCasal, laborMinutes: 90, packaging: 5 })
    expect(result.labor).toBe(75)
    expect(result.totalCost).toBe(124.36)
    expect(result.salePrice).toBe(248.72)
  })

  it('com 0% de ganho vende pelo custo', () => {
    const result = calculatePricing({ ...funkoCasal, markupPercent: 0 })
    expect(result.profit).toBe(0)
    expect(result.salePrice).toBe(44.36)
  })

  it('o total é a soma dos itens já arredondados', () => {
    const r = calculatePricing({ ...funkoCasal, weightGrams: 33.37, printMinutes: 7, laborMinutes: 1 })
    expect(r.totalCost).toBeCloseTo(r.filament + r.energy + r.labor + r.packaging, 10)
  })
})

describe('format', () => {
  it.each([
    ['120,00', 120],
    ['1.234,56', 1234.56],
    ['2.5', 2.5],
    ['1.200', 1200],
    ['0.125', 0.125],
    ['', 0],
    [',', 0],
  ])('lê "%s" como %d', (text, value) => expect(parseNumber(text)).toBe(value))

  it('formata em reais', () => expect(formatCurrency(1234.5)).toBe('R$ 1.234,50'))
})
