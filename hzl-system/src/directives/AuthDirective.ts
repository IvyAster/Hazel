import { type DirectiveBinding } from 'vue'
//import { useUserStore } from '@/stores/user'

// ===== 类型定义 =====

/** 指令支持的权限值类型 */
type AuthValue = string | string[] | ((userPermissions: string[]) => boolean) | undefined

/** 存储在元素上的权限数据 */
interface ElementAuthData {
  requiredAuth: AuthValue
  hasAuth: boolean
  originalDisplay: string
}

/** 扩展 HTMLElement 接口以包含自定义属性 */
declare global {
  interface HTMLElement {
    _auth?: ElementAuthData
  }
}

// ===== 权限检查工具函数 =====

/**
 * 检查用户是否具有所需权限
 * @param requiredAuth - 需要的权限（字符串、数组或函数）
 * @param userPermissions - 用户的权限列表
 * @returns 是否有权限
 */
function checkPermission(
  requiredAuth: AuthValue,
  userPermissions: string[]
): boolean {
  if (!requiredAuth) return true // 如果没有指定权限要求，默认有权限
  
  if (typeof requiredAuth === 'string') {
    return userPermissions.includes(requiredAuth)
  }
  
  if (Array.isArray(requiredAuth)) {
    return requiredAuth.some(auth => userPermissions.includes(auth))
  }
  
  if (typeof requiredAuth === 'function') {
    return requiredAuth(userPermissions)
  }
  
  return false
}

// ===== 指令定义 =====

export const vAuth = {
  /**
   * 元素挂载时检查权限
   */
  mounted(el: HTMLElement, binding: DirectiveBinding<AuthValue>) {
    //const userStore = useUserStore()
    //const userPermissions = userStore.permissions || []
    const requiredAuth = binding.value
    
    //const hasAuth = checkPermission(requiredAuth, userPermissions)
    const hasAuth = true
    
    // 无权限时的处理策略
    if (!hasAuth) {
      // 方案1：移除元素（推荐，最彻底）
      el.parentNode?.removeChild(el)
      
      // 方案2：保留元素但隐藏（组件仍会创建）
      // el.style.display = 'none'
      
      // 方案3：添加禁用样式
      // el.classList.add('auth-disabled')
      // el.setAttribute('disabled', 'true')
    }
    
    // 存储原始信息，用于后续更新
    el._auth = {
      requiredAuth,
      hasAuth,
      originalDisplay: el.style.display
    }
  },
  
  /**
   * 权限更新时重新检查
   */
  updated(el: HTMLElement, binding: DirectiveBinding<AuthValue>) {
    // 如果元素已被移除，直接返回
    if (!el._auth) return
    
    //const userStore = useUserStore()
    //const userPermissions = userStore.permissions || []
    //const hasAuth = checkPermission(binding.value, userPermissions)
    const hasAuth = true
    
    // 如果权限状态发生变化
    if (hasAuth !== el._auth.hasAuth) {
      el._auth.hasAuth = hasAuth
      
      if (hasAuth) {
        // 恢复显示
        el.style.display = el._auth.originalDisplay || ''
      } else {
        // 移除元素
        el.parentNode?.removeChild(el)
      }
    }
  }
}

// 默认导出
export default vAuth