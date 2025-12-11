import axios from 'axios';
import {ElMessage} from 'element-plus';
import type {
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from 'axios';


import {useUrlTemplateInterceptor} from "axios-url-template";
import router from '@/router/Router.ts'
import { useAuthStore } from '@/stores/AuthStore.ts'


// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
export interface ExtraAxiosRequestConfig extends AxiosRequestConfig {
    urlTemplateParams?: unknown
}


type Result<T> = {
    code: string;
    message: string;
    data: T;
};

export class Request {
    instance: AxiosInstance;
    baseConfig: AxiosRequestConfig = {
        baseURL: import.meta.env.VITE_APP_BASE_URL,
        timeout: 10000,
    };

    constructor(config: AxiosRequestConfig) {
        this.instance = axios.create(Object.assign(this.baseConfig, config));
        //this.instance.interceptors.request.use(urlTemplateInterceptor());
        useUrlTemplateInterceptor(this.instance, {urlAsTemplate: true});
        this.instance.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                // config.headers['token'] = 'token';
                //请求拦截，可以在这里处理一些请求前需要携带的参数，比如token
              //config.headers['Authorization'] = 'Bearer 4928cd24d4354333b626528e9e7bf042';
              const authStore = useAuthStore()
              config.headers['Authorization'] = `Bearer ${authStore.getToken()}`
                return config;
            },
            (err) => {
                console.log(err);
                return Promise.reject(new Error(err.message || 'Request failed'));
            }
        );

        this.instance.interceptors.response.use(
            (res: AxiosResponse) => {
                if (res.data.code == '200') {
                    return res;
                }
                if (res.data.code === '401') {
                    router.push('/login').then(() => {
                    })
                    return res
                } else {
                    return Promise.reject(new Error(res.data.message || 'Request failed'));
                }
            },
            (err) => {
                console.log(err, 'err');
                let message = '';
                if (!err.response || !err.response.status) {
                    return Promise.reject(new Error('未知错误'));
                }
                switch (err.response.status) {
                    case 401:
                        message = '未授权，请重新登录(401)';
                        location.href = '/login';
                        // 这里可以清空一些登录用户信息
                        break;
                    case 403:
                        message = '拒绝访问(403)';
                        break;
                    case 404:
                        message = '请求出错(404)';
                        break;
                    case 408:
                        message = '请求超时(408)';
                        break;
                    case 500:
                        message = '服务器错误(500)';
                        break;
                    case 501:
                        message = '服务未实现(501)';
                        break;
                    case 502:
                        message = '网络错误(502)';
                        break;
                    case 503:
                        message = '服务不可用(503)';
                        break;
                    case 504:
                        message = '网络超时(504)';
                        break;
                    case 505:
                        message = 'HTTP版本不受支持(505)';
                        break;
                    // case [625738019021815808]:
                    //   message = "服务端异常)";
                    //   break;
                    default:
                        message = `连接出错(${err.response.status})!`;
                }
                // 这里错误消息可以使用全局弹框展示出来
                // 比如element plus 可以使用 ElMessage
                console.log(message);
                return Promise.reject(new Error(message));
            }
        );
    }


  public async request<T>(config: ExtraAxiosRequestConfig): Promise<Result<T>> {
    return this.instance
      .request<Result<T>>(config as AxiosRequestConfig)
      .then((res: AxiosResponse['data']) => res.data)
      .catch((err) =>
        //
        {
          ElMessage({
            message: err.message,
            type: 'error',
          })
          return Promise.reject(new Error(err.message || 'Request failed'))
        },
      )
  }

    public get<T>(config?: ExtraAxiosRequestConfig): Promise<Result<T>> {
        return this.request<T>({method: 'GET', ...config});
        //.then((res) => res)
    }

    public post<T>(config?: ExtraAxiosRequestConfig): Promise<Result<T>> {
        return this.request<T>({method: 'POST', ...config});
    }

    public put<T>(config?: ExtraAxiosRequestConfig): Promise<Result<T>> {
        return this.request<T>({method: 'PUT', ...config});
    }

    public delete<T>(config?: ExtraAxiosRequestConfig): Promise<Result<T>> {
        return this.request<T>({method: 'DELETE', ...config});
    }
}

const request = new Request({});

export default request;
