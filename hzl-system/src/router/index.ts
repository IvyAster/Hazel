import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from 'vue-router'


const routes: Array<RouteRecordRaw> = [
  {
    path: '/micro-apps/manage',
    name: 'micro-apps-manage',
    component: async () => import('@/views/micro_app/MicroAppView.vue')
  },
  {
    path: '/menu/manage',
    name: 'menu-manage',
    component: async () => import('@/views/menu/MenuManageView.vue')
  },
  {
    path: '/dict/manage',
    name: 'dict-manage',
    component: async () => import('@/views/dict/DictManageView.vue')
  }
]
const router = createRouter({
  // 微应用模式下使用hash路由，避免与主应用路由冲突
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});
export default router
