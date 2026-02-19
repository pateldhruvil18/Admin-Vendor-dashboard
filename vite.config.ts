import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), TanStackRouterVite()],
  server: {
    host: '0.0.0.0', // Bind to all network interfaces
    port: 5173, // Explicitly set the port to 5173
    strictPort: true, // Ensure the server fails if port 5173 is unavailable
    open: true, // Automatically open the browser
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: '/index.html',
      },
    },
  },
})
