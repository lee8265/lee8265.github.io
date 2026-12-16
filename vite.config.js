import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the build work anywhere: GitHub Pages (project or user site),
// Netlify, Vercel, or even opened straight from the dist/ folder.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})
