import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

export interface PaginationParams {
  page: number;
  limit: number;
}

@Injectable()
export class PaginationMiddleware implements NestMiddleware {
  use(
    req: Request & { pagination: PaginationParams },
    _res: Response,
    next: NextFunction,
  ) {
    console.log('Request of query...', req.query);

    let page = parseInt(req.query.page as string, 10);
    let limit = parseInt(req.query.limit as string, 10);

    if (isNaN(limit) || limit <= 0) limit = 20;
    if (isNaN(page) || page <= 0) page = 1;

    req.pagination = {
      page: page - 1,
      limit,
    };

    next();
  }
}
