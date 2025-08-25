import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface ApiResponse<T = any> {
  isSuccess: boolean;
  statusCode: number;
  message: string;
  data?: T;
}

type ControllerReturnValue<T> = T | { message: string; data?: T } | { data: T };

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const response = context.switchToHttp().getResponse();
    const statusCode = response.statusCode;

    let defaultMessage = 'Success';
    if (
      statusCode >= HttpStatus.BAD_REQUEST &&
      statusCode < HttpStatus.INTERNAL_SERVER_ERROR
    ) {
      defaultMessage = 'An error occurred';
    }

    return next.handle().pipe(
      map((resultData: ControllerReturnValue<T>) => {
        let finalMessage = defaultMessage;
        let dataToReturn: T | undefined = undefined;

        if (
          resultData &&
          typeof resultData === 'object' &&
          'message' in resultData &&
          'data' in resultData &&
          resultData.data !== undefined
        ) {
          finalMessage = resultData.message;
          dataToReturn = resultData.data as T;
        } else if (
          resultData &&
          typeof resultData === 'object' &&
          'message' in resultData &&
          !('data' in resultData)
        ) {
          finalMessage = resultData.message;
        }

        return {
          isSuccess:
            statusCode >= HttpStatus.OK && statusCode < HttpStatus.BAD_REQUEST,
          statusCode,
          message: finalMessage,
          data: dataToReturn,
        };
      }),
    );
  }
}
