import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Caminhos relativos: o build funciona em qualquer hospedagem estática ou subpasta.
  base: './',
  plugins: [react()],
})
