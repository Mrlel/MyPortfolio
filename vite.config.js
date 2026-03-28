import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // autorise ngrok et toutes les interfaces réseau
    port: 5173, // ton port React (optionnel)
    strictPort: false,
    allowedHosts: ['unofficial-etha-wolflike.ngrok-free.dev'] // ton URL ngrok
  }
})