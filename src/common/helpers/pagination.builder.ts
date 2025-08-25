export interface PaginationInterface {
  page: number;
  limit: number;
  totalResult: number;
  foundResult: number;
}

export interface PaginationReturnInterface {
  page: number;
  limit: number;
  foundResult: number;
  totalResult: number;
}

export interface PaginationParamsInterface {
  page: number;
  limit: number;
}

export const paginationBuilder = ({
  page,
  limit,
  totalResult,
  foundResult,
}: PaginationInterface): PaginationReturnInterface => {
  return {
    page: page + 1,
    limit,
    foundResult,
    totalResult,
  };
};
