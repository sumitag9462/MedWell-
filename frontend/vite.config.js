import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Your existing proxy setup (if you have one)
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:6000',
        changeOrigin: true,
      },
      // Proxy uploaded files served from backend
      '/uploads': {
        target: 'http://localhost:6000',
        changeOrigin: true,
      },
    },
  },
  // Add this build configuration to fix the error
  build: {
    target: 'esnext' // This tells Vite to use a modern JS environment that supports import.meta.env
  }
})