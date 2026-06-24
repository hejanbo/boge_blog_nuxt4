export interface ApiResult<T = null> {
  code: number;
  msg: string;
  data: T | null;
}

export interface ApiPageResult<T = null> {
  code: number;
  msg: string;
  data: T[] | null;

  page: number
  page_size: number
  total: number
  total_pages: number
}
