import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router/Router.ts'
import HzlDynIcon from '@/components/HzlDynIcon.ts'
import { ElIcon} from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import "@/styles/style.scss"
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import { start } from 'qiankun'
import { Buffer } from 'buffer'


const app = createApp(App)
// // 关键：将 Buffer 挂载到 window 全局
// window.Buffer = Buffer;
// // 兼容 eciesjs 依赖的 global 对象
// window.global = window;
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
globalThis.Buffer = Buffer

app.use(createPinia())
app.use(router)
app.use(ElIcon)
app.use(ElementPlus, {
  locale: zhCn
})
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}


app.component('HzlDynIcon', HzlDynIcon)
router.isReady().then(() => {
  app.mount('#app')
  start({
    sandbox: true,
    //singular: true,
  })
})
