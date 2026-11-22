import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

const tauriConf = JSON.parse(readFileSync(new URL('./src-tauri/tauri.conf.json', import.meta.url), 'utf8')) as { version: string }

export default defineConfig({
  plugins: [react()],
  // Shown in ⚙ → About; the app's version lives in tauri.conf.json.
  define: { __APP_VERSION__: JSON.stringify(tauriConf.version) },
  // Tauri expects a fixed dev port and must not have Vite clear its console output.
  clearScreen: false,
  server: { port: 5318, strictPort: true },
  // The SQLite WASM build (browser dev mode) loads its .wasm relative to its own module.
  optimizeDeps: { exclude: ['@sqlite.org/sqlite-wasm'] },
})
