// 集中管理所有自定义指令的类型

// v-auth 指令
export type AuthValue = string | string[] | ((permissions: string[]) => boolean)

// v-permission 指令（如果有）
export type PermissionValue = string

declare module 'vue' {
  interface ComponentCustomProperties {
    vAuth: AuthValue
    vPermission: PermissionValue
  }
}

// 确保是模块
export {}