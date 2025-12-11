import { defineStore } from 'pinia'

export const useAuthStore = defineStore('main-auth', {
  state: () => ({
    auth: {

    } as {token: string | null;}
  }),
  actions: {
    setToken(token: string) {
      localStorage.setItem('main-auth', token)
      this.auth.token = token
    },
    getToken() {
      return this.auth.token
    },
    reset(){
      localStorage.removeItem('main-auth')
      this.auth.token = null
    },
    hasLogin(): boolean{
      const authed = this.auth.token != null && this.auth.token.length > 0;
      if(authed){
        return true
      }
      const storage = localStorage.getItem('main-auth');
      if(storage){
        this.auth.token = storage
        return true
      }
      return false
    }
  }
})
