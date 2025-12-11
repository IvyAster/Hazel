import { defineStore } from 'pinia'
import type { MicroAppVo } from '@/model/MicroAppModel.ts'


export const useAppsStore = defineStore('micro-apps', {
  state: () => ({
    apps: [] as MicroAppVo[]
  }),
  actions: {
    setApps(apps: MicroAppVo[]) {
      this.apps = apps
    }
  }
})
