import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativo: o build funciona em qualquer subcaminho (artefato, Vercel, pasta local)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { chunkSizeWarningLimit: 1200 },
})
