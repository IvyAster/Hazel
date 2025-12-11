interface MenuVo{
  label: string,
  path: string,
  icon?: string | null,
  children: MenuVo[],
  meta?: never | null,
}

interface BasePageQueryReq {
  page?: number | null,
  size?: number | null,
}

interface Pagination<T> {
  // 分页的页索引
  page: number;
  // 页元素大小
  size: number;
  // 总页数
  pages: number;
  // 总元素数
  total: number;
  // 页面元素内容
  data?: T[];
}

interface Meta<K, V>{
  key?: K | null,
  value?: V | null,
}


export type {MenuVo, BasePageQueryReq, Pagination, Meta}
