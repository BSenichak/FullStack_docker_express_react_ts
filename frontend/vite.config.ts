import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // Змушує Vite постійно перевіряти файли
    },
    host: true, // Потрібно для Docker
    strictPort: true,
    port: 5173,
  },
})
