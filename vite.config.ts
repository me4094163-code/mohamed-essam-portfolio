import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
  build: {
    target: 'esnext',
    assetsInlineLimit: 100000000,
  },
})
