import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import dts from 'unplugin-dts/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), dts({
    include: ['lib'],
    bundleTypes: true,
    tsconfigPath: './tsconfig.lib.json'
  })],
  build: {
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, 'lib/main.ts'),
      formats: ['es']
    },
    rolldownOptions: {
      external: ['react', 'react/jsx-runtime', 'react-dom']
    }
  }
})
