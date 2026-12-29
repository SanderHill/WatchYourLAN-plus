import { defineConfig, loadEnv } from 'vite'
import solid from 'vite-plugin-solid'

export default defineConfig(({ command, mode }) => {
  // Backend for `npm run dev`; override with VITE_BACKEND in frontend/.env.local
  const backend = loadEnv(mode, '.').VITE_BACKEND || 'http://localhost:8840'

  return {
    plugins: [solid()],
    // The Go server serves the embedded build under this path
    base: command === 'build' ? '/fs/public/' : '/',
    server: {
      proxy: {
        '/api': backend,
        '/fs': backend,
      }
    }
  }
})
