import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar el sitio en GitHub Pages o en cualquier subcarpeta.
export default defineConfig({
  plugins: [react()],
  base: './',
})
