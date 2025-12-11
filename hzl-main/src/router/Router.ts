import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/AuthStore.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: async () => import('@/views/LoginView.vue')
    },
    {
      path: '/',
      name: 'home',
      component: async () => import('@/layout/HzlLayout.vue'),
      children:[
        {
          path: '/hzl-main/sub-app/frame/:menuId',
          name: 'IFrame',
          props: true,
          meta: {},
          component: async () => import('@/views/SubIFrameView.vue')
        },
        { path: '/:pathMatch(.*)*', component: async () => import('@/views/SubAppView.vue')}
      ]
    },
  ],
})

const publicPaths = ['/login'];
// // 添加导航守卫
router.beforeEach((to, _from, next) => {
  const {hasLogin} = useAuthStore()
  const isPublicPath = publicPaths.includes(to.path);
  // 1. 如果是白名单页面（如登录页），直接放行
  if (isPublicPath) {
    next();
    return;
  }
  const isLoginPage = to.path === '/login';
  if (hasLogin()) {
    next()
    return
  }

  // 2. 已登录用户访问登录页，则跳转首页
  if (hasLogin() && isLoginPage) {
    next({path: '/'});
    return;
  }

  next('/login')

  // 3. 非登录用户访问非白名单页面，跳转登录并携带重定向参数
  // if (!hasLogin()) {
  //   usePassportStore().ackLogin().then(_ => {
  //     next()
  //   })
  // }
});

export default router
