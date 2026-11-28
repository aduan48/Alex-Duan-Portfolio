import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  plugins: [react(), imagetools()], // imagetools: ?w=640 on an image import makes a resized copy at build time
  build: {
    // Keeps target definitions safe for backdrop-filters and flex layouts
    target: 'es2022', 
    cssMinify: 'esbuild', // Uses lightning-fast, structurally stable minification
    minify: 'esbuild',
  }
})