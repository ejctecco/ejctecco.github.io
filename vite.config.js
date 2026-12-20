import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repo <usuario>.github.io => se sirve en la raíz, base '/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
