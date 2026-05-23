import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
    server: {
    proxy: {
      "/api": {
        target: "https://localhost:7194", // or http://5107
        changeOrigin: true,
        secure: false
      }
    }
  },
  plugins: [
    react(),
    tailwindcss()
  ],
})
