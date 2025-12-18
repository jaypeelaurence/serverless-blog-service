import { Controller, Get } from '@nestjs/common';
import c from 'common/constants';
import { Response } from 'common/models';
import dayjs from 'dayjs';

@Controller()
export default class AppController {
  @Get()
  async index(): Promise<Response> {
    const currentDate = dayjs();

    return {
      data: {
        server_timezone: `${currentDate.format(c.DATE_FORMAT)} ${
          process.env.APP_TIMEZONE
        }`,
        version: process.env.APP_VERSION,
      },
      message: `Welcome to ${process.env.APP_NAME} API`,
    };
  }
}
