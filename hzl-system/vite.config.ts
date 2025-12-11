import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import qiankun from 'vite-plugin-qiankun'
import { resolve } from 'path';


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    //vueDevTools(),
    qiankun(`hzl-system`, {
      // 子应用的name值
      useDevMode: true,
    }),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  server: {
    port: 7001,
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
  base: '/hzl-system',
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        format: 'umd',
        name: 'hzl-system',
        entryFileNames: 'static/js/[name].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
        chunkFileNames: 'chunks/[name]-[hash].js'
      }
    }
  }
})
