export interface PricingInput {
  pricePerKg: number
  weightGrams: number
  printMinutes: number
  energyPerHour: number
  laborMinutes: number
  laborPerHour: number
  packaging: number
  /** Percentual aplicado sobre o custo total. 100 dobra o valor. */
  markupPercent: number
}

export interface PricingResult {
  filament: number
  energy: number
  labor: number
  packaging: number
  totalCost: number
  profit: number
  salePrice: number
}

const toCents = (value: number) => Math.round((value + Number.EPSILON) * 100)

/** Arredonda cada item em centavos, para o total sempre bater com a soma exibida. */
export function calculatePricing(input: PricingInput): PricingResult {
  const filament = toCents((input.pricePerKg * input.weightGrams) / 1000)
  const energy = toCents((input.energyPerHour * input.printMinutes) / 60)
  const labor = toCents((input.laborPerHour * input.laborMinutes) / 60)
  const packaging = toCents(input.packaging)
  const totalCost = filament + energy + labor + packaging
  const profit = Math.round((totalCost * input.markupPercent) / 100)

  return {
    filament: filament / 100,
    energy: energy / 100,
    labor: labor / 100,
    packaging: packaging / 100,
    totalCost: totalCost / 100,
    profit: profit / 100,
    salePrice: (totalCost + profit) / 100,
  }
}
