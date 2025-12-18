import { RouterModule } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';
import routes from 'services/app/routes';
import VideoModule from 'services/video';

export default [
  RouterModule.register(routes),
  ThrottlerModule.forRoot([
    {
      ttl: 6000,
      limit: 10,
    },
  ]),
  VideoModule,
];
