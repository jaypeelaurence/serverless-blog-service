import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { isUUID } from 'class-validator';
import { Observable } from 'rxjs';
import { ParamInvalidException } from 'services/app/exceptions';

export const PARAM_TYPES = [
  {
    value: 'id',
    type: 'uuid',
  },
];

@Injectable()
export default class ParamInterceptor implements NestInterceptor {
  async validateParam(field: string, value: any): Promise<boolean> {
    const paramType = PARAM_TYPES.find((param) => param.value === field);

    if (!paramType) return false;

    switch (paramType.type) {
      case 'uuid':
      default:
        if (typeof value === 'object') {
          for (let i = 0; i < value.length; i++) {
            if (!isUUID(value[i])) return false;
          }
        } else if (!isUUID(value)) return false;
        break;
    }

    return true;
  }

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const http = context.switchToHttp();
    const request = http.getRequest();
    const { params, query } = request;

    const _params = Object.entries(params);
    const _query = Object.entries(query);

    const errors = {};

    for (let i = 0; i < _params.length; i++) {
      if (!_params[i]) continue;

      const [field, value] = _params[i];

      if (!(await this.validateParam(field, value))) {
        const __param = PARAM_TYPES.find((param) => param.value === field);
        if (!__param) continue;

        const { value: param, type } = __param;

        errors['params'] = [
          ...(errors['params'] ?? []),
          { value, param, type },
        ];
      }
    }

    for (let i = 0; i < _query.length; i++) {
      if (!_query[i]) continue;

      const [field, value] = _query[i];

      if (!(await this.validateParam(field, value))) {
        const __query = PARAM_TYPES.find((param) => param.value === field);
        if (!__query) continue;

        const { value: param, type } = __query;

        errors['queries'] = [
          ...(errors['queries'] ?? []),
          { value, param, type },
        ];
      }
    }

    if (Object.entries(errors).length) throw new ParamInvalidException(errors);

    return next.handle();
  }
}
