import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 12000,
    host: '0.0.0.0',
    allowedHosts: ['all-hands.dev', 'work-1-gdgsizzrwrjhptel.prod-runtime.all-hands.dev']
  }
})