import request from '@/utils/Axios.ts'

interface LoginReq {
  taskId: string,
  account: string,
  password: string,
}

interface LoginResultVo {
  account: AccountVo;
  token: string;
}

interface AccountVo {
  accountId: string;
  accountName: string;
  accountState: string;
  accountType: string;
  /** 创建时间 */
  cts: string;
  /** 更新时间 */
  uts: string;
}

interface LoginTaskVo{
  taskId: string,
  key: string,
}


class AccountApiImpl{
  login = async (req: LoginReq): Promise<LoginResultVo> => {
    const response = await request.post<LoginResultVo>({
      url: '/api/system/account/login',
      data: req
    });
    return response.data;
  }

  loginTask = async() : Promise<LoginTaskVo> => {
    const response = await request.get<LoginTaskVo>({
      url: '/api/system/account/login/task',
    })
    return response.data;
  }
}


export const AccountApi = new AccountApiImpl();
export type { LoginReq, LoginTaskVo }
