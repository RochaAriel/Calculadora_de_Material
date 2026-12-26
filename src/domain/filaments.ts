export type FilamentId = 'pla' | 'petg' | 'tpu'

export interface Filament {
  id: FilamentId
  name: string
  pricePerKg: number
  /** Cor do carretel na ilustração. */
  color: string
}

export const FILAMENTS: Filament[] = [
  { id: 'pla', name: 'PLA', pricePerKg: 120, color: '#2f73e8' },
  { id: 'petg', name: 'PETG', pricePerKg: 120, color: '#f0713a' },
  { id: 'tpu', name: 'TPU', pricePerKg: 145, color: '#3fb694' },
]
