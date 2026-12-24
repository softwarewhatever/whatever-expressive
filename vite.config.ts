import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Ships LICENSE, NOTICE and the license texts with the deployed showcase */
const notices = (): Plugin => ({
  name: 'notices',
  generateBundle() {
    const files = [
      'LICENSE',
      'NOTICE',
      'licenses/Apache-2.0.txt',
      'licenses/OFL-1.1-google-sans-flex.txt',
      'licenses/OFL-1.1-jetbrains-mono.txt',
    ]
    this.emitFile({
      type: 'asset',
      fileName: 'NOTICE.txt',
      source: files
        .map((file) => readFileSync(new URL(file, import.meta.url), 'utf8').trim())
        .join(`\n\n${'='.repeat(78)}\n\n`),
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  server: {
    // Tailscale name of this machine, to open the dev server from other devices
    allowedHosts: ['fedora.tail39a282.ts.net'],
  },
  build: { license: { fileName: 'dependency-licenses.txt' } },
  plugins: [react(), tailwindcss(), notices()],
  resolve: {
    alias: [
      {
        find: '@',
        replacement: fileURLToPath(new URL('./src', import.meta.url)),
      },
    ],
  },
})
