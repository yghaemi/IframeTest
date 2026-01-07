import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/masterpage/',
  server: {
    host: '0.0.0.0', // allow external connections (e.g. from Docker)
    port: 5173,
    allowedHosts: [
      'local.antecedentwriting.com', // your nginx domain
      'host.docker.internal',        // nginx upstream hostname
    ],
  },
})
