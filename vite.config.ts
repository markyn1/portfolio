import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativo: funciona em GitHub Pages (/portfolio/) e na raiz de um domínio.
export default defineConfig({
  base: './',
  plugins: [react()],
})
