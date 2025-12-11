import type { BasePageQueryReq, Meta, Pagination } from '@/model/CommonModel.ts'
import request from '@/utils/Axios.ts'

interface MicroServiceVo {
  index: number
  appId: string
  serviceId: string
  serviceName: string
  serviceEntry: string
  mountPoint: string
  routePattern: string
  serviceStatus: string
  serviceStatusName: string
  cts: string
  uts: string
}

interface MicroServiceUpdateReq {
  serviceId?: string
  appId: string
  serviceName?: string | null
  serviceEntry?: string | null
  serviceStatus?: string | null
  mountPoint?: string | null
  routePattern?: string | null
}

interface MicroServiceQueryReq extends BasePageQueryReq {
  appId: string
  serviceStatus?: string | null
  serviceName?: string | null
}

class MicroServiceApiImpl {
  pageService = async (req: MicroServiceQueryReq): Promise<Pagination<MicroServiceVo>> => {
    const response = await request.post<Pagination<MicroServiceVo>>({
      url: '/api/system/fe-micro-service/page/services',
      data: req,
    })
    return response.data
  }

  listUsedServices = async (appId: string): Promise<MicroServiceVo[]> => {
    const response = await request.get<MicroServiceVo[]>({
      url: '/api/system/fe-micro-service/used/services',
      params: {
        appId,
      },
    })
    return response.data
  }

  listServiceStateOptions = async (): Promise<Meta<string, string>[]> => {
    const response = await request.get<Meta<string, string>[]>({
      url: '/api/system/fe-micro-service/status/options',
    })
    return response.data
  }

  createService = async (req: MicroServiceUpdateReq): Promise<MicroServiceVo> => {
    const response = await request.post<MicroServiceVo>({
      url: '/api/system/fe-micro-service/create',
      data: req,
    })
    return response.data
  }

  updateService = async (req: MicroServiceUpdateReq): Promise<MicroServiceVo> => {
    const response = await request.post<MicroServiceVo>({
      url: '/api/system/fe-micro-service/update',
      data: req,
    })
    return response.data
  }
}

export const MicroServiceApi = new MicroServiceApiImpl()

export type { MicroServiceVo, MicroServiceQueryReq, MicroServiceUpdateReq }
