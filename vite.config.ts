import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative asset paths so the build works under /Shaashuai/ on GitHub Pages
  // (and from any subpath or a local folder) without further config.
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
})
