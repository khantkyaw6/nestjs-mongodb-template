import { PaginationParamsInterface } from 'src/common/helpers/pagination.builder';
import { JwtPayload } from 'src/guards/jwt.guard';

declare module 'express' {
  interface Request {
    user?: JwtPayload;
    pagination: PaginationParamsInterface;
  }
}
