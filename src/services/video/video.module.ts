import { Module } from '@nestjs/common';

import controllers from './controllers';
import providers from './providers';

@Module({
  controllers,
  providers,
})
export default class AppModule {}
