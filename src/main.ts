/* eslint-disable import/order */
import { config } from 'dotenv';

config();

import { NestFactory } from '@nestjs/core';

import AppModule from './services/app';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import * as bodyParser from 'body-parser';
import compression from 'compression';
import session from 'express-session';
import c from 'common/constants';

import { urlencoded } from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    rawBody: true,
  });

  app.set('trust proxy', 1);

  app.enableCors({
    origin: '*',
    methods: '*',
    allowedHeaders: '*',
  });

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.use(urlencoded({ extended: true, limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(
    session({
      secret: process.env.SALT_SECRET,
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: c.CACHE_TTL * 6 },
    }),
  );
  app.use(compression());

  await app.listen(process.env.APP_PORT as string);
}
bootstrap();
