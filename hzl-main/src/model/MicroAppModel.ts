import type { ObjectType } from 'qiankun'

interface MicroAppVo {
  name: string
  entry: string
  container: string
  activeRule: string
  props?: ObjectType
}


export type {MicroAppVo}
