import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /<repo-name>/, so the deploy
  // workflow sets BASE_PATH. Locally the site runs from "/".
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
