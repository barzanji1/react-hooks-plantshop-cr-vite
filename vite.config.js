import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vitest configuration for React testing
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/__tests__/setup.jsx',
  }
})