import { Module } from '@nestjs/common';

import controllers from './controllers';
import _imports from './imports';
import providers from './providers';

@Module({
  imports: _imports,
  controllers,
  providers,
})
export default class AppModule {}
