import { MicroServiceApi } from '@/api/MicroServiceApi.ts'
import { APP_ID } from '@/model/Constants.ts'
import {registerMicroApps } from 'qiankun'

export const registerMicroServices = (auth: string) => {
  MicroServiceApi.listUsedServices(APP_ID).then(res => {
    res.forEach(ms => {
      // 这里每次切换子应用路由时都会重新挂载, 当前在2.x版本没有其它解决方案只能通过loadMicroApps手动管理生命周期可行
      // 3.x版本可通过以下参数解决, 期待3.x版本稳定版发布
      /*
          start({
            sandbox: {
              experimentalStyleIsolation: true, // 3.x 的代理沙箱
            }
          })
       */
      registerMicroApps([
        {
          name: ms.serviceName,
          entry: ms.serviceEntry,
          container: ms.mountPoint,
          activeRule: (location) => {
            // ✅ 只在根路径变化时触发，子路由变化不触发
            return location.pathname.startsWith(ms.routePattern)
          },
          props: {
            appId: APP_ID,
            token: auth,
          },
        },
      ])
    })
  })
}
