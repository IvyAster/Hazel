import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () =>{
  const appInfo = ref<
    {
      appId: string | null,
      authorization: string | null,
    }
  >({
    appId: null,
    authorization: null,
  } )

  const setAppInfo = (appId: string, authorization: string) => {
    appInfo.value = {
      appId,
      authorization,
    }
  }

  const getAppId = () => appInfo.value.appId

  const getAuthorization = () => appInfo.value.authorization

  const clearAppInfo = () => {
    appInfo.value = {
      appId: null,
      authorization: null,
    }
  }
  return { setAppInfo, getAppId, getAuthorization, clearAppInfo }
})
