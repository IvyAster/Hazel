import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import nodePolyfills from 'rollup-plugin-polyfill-node'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    nodePolyfills({
      include: ['node_modules/eciesjs/**/*', 'node_modules/secp256k1/**/*'], // 仅对 eciesjs 及其依赖生效
      // globals: {
      //   Buffer: true, // 全局挂载 Buffer
      //   global: true,
      // },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    // 预构建 buffer 库，避免依赖解析问题
    include: ['buffer'],
  },
  server: {
    port: 5173,
    host: true,
    open: true,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:21979',
        changeOrigin: true,
      },
    },
  },
})
