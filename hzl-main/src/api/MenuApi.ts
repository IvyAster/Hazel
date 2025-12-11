import request from '@/utils/Axios.ts'
import type { BasePageQueryReq, Meta } from '@/model/CommonModel.ts'

interface MenuVo {
  index: number;
  appId: string;
  menuId: string;
  menuName: string;
  menuType: string;
  menuTypeName?: string; // 对应 Option<&'static str> → 可选字符串
  menuActionType: string;
  menuActionTypeName?: string; // 对应 Option<&'static str> → 可选字符串
  menuIcon?: string;
  menuRoute?: string; // 对应 Option<String> → 可选字符串
  routeParam?: string;
  weight: number;
  parentId: string;
  parentName?: string;
  authority?: string; // 对应 Option<String> → 可选字符串
  menuStatus: string;
  menuStatusName?: string; // 对应 Option<&'static str> → 可选字符串
  cts: string;
  uts: string;
  children: MenuVo[]; // 对应 Vec<MenuVo> → 自身类型数组（递归引用）
}

interface MenuQueryReq extends BasePageQueryReq{
  // 非 Option 类型 → 必选属性
  appId: string;

  // Option<String> → 可选字符串属性
  menuId?: string;
  menuName?: string;
  menuType?: string;
  menuActionType?: string;
  menuRoute?: string;
  parentId?: string;
  authority?: string;
  menuStatus?: string;

  // Option<Vec<String>> → 可选字符串数组属性
  menuIds?: string[];
  menuTypes?: string[];
  parentIds?: string[];
  menuStatuses?: string[];
}

interface MenuUpdateReq {
  appId: string;
  menuId?: string;
  menuName: string;
  menuType: string;
  menuActionType: string;
  weight: number;
  menuIcon?: string;
  menuRoute?: string | null;
  routeParam?: string;
  parentId?: string | null;
  authority?: string | null;
  menuStatus?: string | null;
}

class MenuApi {
  treeMenu = async (req: MenuQueryReq): Promise<MenuVo[]> => {
    const response = await request.post<MenuVo[]>({
      url: '/api/system/menu/tree/all',
      data: req,
    })
    return response.data
  }

  usedTreeMenu = async (appId: string): Promise<MenuVo[]> => {
    const response = await request.get<MenuVo[]>({
      url: '/api/system/menu/tree',
      params: {
        appId: appId
      } as MenuQueryReq,
    })
    return response.data
  }

  listMenuStateOptions = async (): Promise<Meta<string, string>[]> => {
    const response = await request.get<Meta<string, string>[]>({
      url: '/api/system/menu/state/options',
    })
    return response.data
  }

  listMenuTypeOptions = async (): Promise<Meta<string, string>[]> => {
    const response = await request.get<Meta<string, string>[]>({
      url: '/api/system/menu/type/options',
    })
    return response.data
  }

  listMenuActionOptions = async (): Promise<Meta<string, string>[]> => {
    const response = await request.get<Meta<string, string>[]>({
      url: '/api/system/menu/action/options',
    })
    return response.data
  }

  createMenu = async(req: MenuUpdateReq) : Promise<MenuVo> =>{
    const response = await request.post<MenuVo>({
      url: '/api/system/menu/create',
      data: req,
    })
    return response.data
  }

  updateMenu = async(req: MenuUpdateReq) : Promise<MenuVo> =>{
    const response = await request.post<MenuVo>({
      url: '/api/system/menu/update',
      data: req,
    })
    return response.data
  }

  findMenu = async(menuId: string): Promise<MenuVo> => {
    const response = await request.get<MenuVo>({
      url: '/api/system/menu',
      params: {
        menuId,
      }
    })
    return response.data
  }
}

export const menuApi = new MenuApi();
export type{
    MenuVo,
    MenuQueryReq,
    MenuUpdateReq
};
