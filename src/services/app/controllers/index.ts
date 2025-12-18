import { Controller, UseGuards, UseInterceptors } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { ExtendedController } from '@yuriyempty/nestjs-extended-controller';

import AppController from './app.controller';
import { ParamInterceptor } from '../interceptors';

export { AppController };

@UseInterceptors(ParamInterceptor)
@UseGuards(ThrottlerGuard)
@Controller('api')
class _AppController {}

@ExtendedController({
  parent: _AppController,
  path: 'v1',
})
export class Version1Controller {}

@ExtendedController({
  parent: _AppController,
  path: 'v2',
})
export class Version2Controller {}

@ExtendedController({
  parent: _AppController,
  path: 'v3',
})
export class Version3Controller {}

@ExtendedController({
  parent: _AppController,
  path: 'public',
})
export class PublicController {}

export default [AppController];
