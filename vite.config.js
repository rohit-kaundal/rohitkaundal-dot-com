import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The hero's editor scene (Phaser) is a single lazy chunk of ~1.7 MB
    // (~385 KB gzipped), loaded after first paint. The main bundle stays small.
    chunkSizeWarningLimit: 1800,
  },
})
