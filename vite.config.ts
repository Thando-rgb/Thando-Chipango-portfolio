import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

// Every sub-page is a real HTML entry so each URL is a static, indexable
// document. Case-study entries are discovered from work/<slug>/index.html,
// which scripts/generate-pages.js keeps in sync with src/data.ts.
function collectInputs(): Record<string, string> {
  const inputs: Record<string, string> = {
    main: resolve(__dirname, 'index.html'),
    work: resolve(__dirname, 'work/index.html'),
    about: resolve(__dirname, 'about/index.html'),
    contact: resolve(__dirname, 'contact/index.html'),
  }

  const workDir = resolve(__dirname, 'work')
  if (existsSync(workDir)) {
    for (const entry of readdirSync(workDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const page = resolve(workDir, entry.name, 'index.html')
      if (existsSync(page)) {
        inputs[`work-${entry.name}`] = page
      }
    }
  }

  return inputs
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: collectInputs(),
    },
  },
})