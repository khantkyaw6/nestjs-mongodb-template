import { PaginationReturnInterface } from '../helpers/pagination.builder';

export interface ApiResponse<T = any, K extends string = 'key'> {
  message?: string;
  data?: {
    [P in K]?: T; // the data itself
  } & {
    pagination?: PaginationReturnInterface; // pagination separate
  };
}

export interface PaginationRepositoryResponse<T = any> {
  rows?: T;
  pagination: PaginationReturnInterface;
}
