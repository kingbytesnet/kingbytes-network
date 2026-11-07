import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para que el build funcione también desde subcarpetas o file://
export default defineConfig({
  plugins: [react()],
  base: './',
})
