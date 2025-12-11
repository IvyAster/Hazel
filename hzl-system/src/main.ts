import './public-path.js'

import './assets/main.css'

import { createApp, type App } from 'vue'
import { createPinia } from 'pinia'

import MyApp from './App.vue'
import router from './router'
import { renderWithQiankun, type QiankunProps } from 'vite-plugin-qiankun/dist/helper'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { ElIcon } from 'element-plus'
import HzlDynIcon from '@/components/HzlDynIcon.ts'
import '@/style/style.scss'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'element-plus/dist/index.css'
import { useAuthStore } from '@/stores/AuthStore.ts'
import type {} from '@/types/directive.js' // 类型导入

const pinia = createPinia()

const authStore = useAuthStore(pinia)

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    microAppProps?: any
    __HZL_APP_INSTANCE__?: App | null
  }
}

//let app: App | null = null

// 渲染函数
const render = (container?: HTMLElement) => {
  const app = createApp(MyApp)
  window.__HZL_APP_INSTANCE__ = app;
  app.use(ElIcon)
  app.use(ElementPlus, {
    locale: zhCn,
  })
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }

  app.component('HzlDynIcon', HzlDynIcon)

  app.use(pinia)
  app.use(router)

  const isQiankun = !!(window as any).__POWERED_BY_QIANKUN__
  if (!container && !isQiankun) {
    authStore.setAppInfo('data-map', '4928cd24d4354333b626528e9e7bf042')
  }

  // 挂载到主应用的容器中或自己的容器中
  app.mount(
    container ? (container.querySelector('#hzl-system-app') as HTMLElement) : '#hzl-system-app',
  )
  console.log('authStore.appInfo: ', authStore.getAppId(), authStore.getAuthorization())
}

// 独立运行时
// if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
//   render()
// }

// 微应用模式
renderWithQiankun({
  // 微应用加载前
  async bootstrap() {},

  // 微应用挂载时
  async mount(props: QiankunProps) {
    console.log('微应用1 mount, app = ', props, window.__HZL_APP_INSTANCE__)
    if (window.__HZL_APP_INSTANCE__) {
      console.warn('应用已挂载，跳过')
      return
    }
    // 存储主应用传递的props
    window.microAppProps = props
    authStore.setAppInfo(props.appId, props.token)
    // 渲染微应用
    render(props.container)
  },

  // 微应用更新时
  async update(props: QiankunProps) {
    authStore.setAppInfo(props.appId, props.token)
  },

  // 微应用卸载时
  async unmount() {
    authStore.clearAppInfo()
    // 卸载微应用
    window.__HZL_APP_INSTANCE__?.unmount()
    window.__HZL_APP_INSTANCE__ = null
  },
})

export const qiankun = {
  // 子应用名称（需与主应用 registerMicroApps 的 name 一致）
  name: 'hzl-system',
  // 可选：是否启用沙箱（默认 true，隔离主应用全局变量）
  sandbox: true, //{ strictStyleIsolation: true },
}

// if (!(window as any).__POWERED_BY_QIANKUN__) {
//   render()
// }
document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    const isQiankun = !!(window as any).__POWERED_BY_QIANKUN__
    const hasAppElement = document.querySelector('#hzl-system-app') !== null

    if (!isQiankun && hasAppElement) {
      console.log('🚀 独立运行模式，开始渲染')
      render()
    }
  })
})
