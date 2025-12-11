import type { BasePageQueryReq, Pagination } from "@/model/CommonModel";
import request from "@/utils/Axios";

interface DictVo {
  id: number;
  dictId: string;
  dictName: string;
  dictMark?: string|null;
  dictType: string;
  weight: number;
  cts: string;
  uts: string;
}

interface DictQueryReq extends BasePageQueryReq {
    dictId?: string;
    dictName?: string;
    dictMark?: string;
}

interface DictUpdateReq {
  id?: number;
  dictId?: string;
  dictName?: string;
  dictMark?: string;
  weight?: number;
}

interface DictDeleteReq {
  id: number;
  dictId: string;
}


interface DictValueVo {
  id: number;
  dictId: string;
  valueId: string;
  valueName: string;
  valueMark?: string; 
  weight: number;
  dictType: string;
  cts: string;
  uts: string;
}

interface DictValueQueryReq extends BasePageQueryReq {
  dictId?: string;
  valueId?: string;
  valueName?: string;
}

interface DictValueUpdateReq {
  id?: number;
  dictId?: string;
  valueId?: string;
  valueName?: string;
  valueMark?: string;
  weight?: number;
}

interface DictValueDeleteReq {
  id: number;
  valueId: string;
}

class DictApiImpl{
    pageDict = async (req: DictQueryReq): Promise<Pagination<DictVo>> => {
        const response = await request.get<Pagination<DictVo>>({
            url: '/api/system/dict/pages',
            params: req
        });
        return response.data;
    };

    createDict = async (req: DictUpdateReq): Promise<DictVo> => {
        const response = await request.post<DictVo>({
            url: '/api/system/dict/create',
            data: req
        });
        return response.data;
    };

    updateDict = async (req: DictUpdateReq): Promise<DictVo> => {
        const response = await request.post<DictVo>({
            url: '/api/system/dict/update',
            data: req
        });
        return response.data;
    };

    deleteDict = async (req: DictDeleteReq): Promise<DictVo | null> => {
        const response = await request.post<DictVo | null>({
            url: '/api/system/dict/delete',
            data: req
        });
        return response.data;
    };

    pageValues = async (req: DictValueQueryReq): Promise<Pagination<DictValueVo>> => {
        const response = await request.get<Pagination<DictValueVo>>({
            url: '/api/system/dict/value/pages',
            params: req
        });
        return response.data;
    };

    createValue = async (req: DictValueUpdateReq): Promise<DictValueVo> => {
        const response = await request.post<DictValueVo>({
            url: '/api/system/dict/value/create',
            data: req
        });
        return response.data;
    };
    updateValue = async (req: DictValueUpdateReq): Promise<DictValueVo> => {
        const response = await request.post<DictValueVo>({
            url: '/api/system/dict/value/update',
            data: req
        });
        return response.data;
    };
    deleteValue = async (req: DictValueDeleteReq): Promise<DictValueVo | null> => {
        const response = await request.post<DictValueVo | null>({
            url: '/api/system/dict/value/delete',
            data: req
        });
        return response.data;
    };
}

export const DictApi = new DictApiImpl();

export type { DictVo, DictQueryReq, DictUpdateReq, DictDeleteReq, DictValueVo, DictValueQueryReq, DictValueUpdateReq, DictValueDeleteReq };
