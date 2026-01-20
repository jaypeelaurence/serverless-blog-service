import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { chromium, BrowserContext } from 'playwright';

@Injectable()
export default class BrowserService implements OnModuleDestroy {
  private context: BrowserContext;

  async getContext(): Promise<BrowserContext> {
    if (!this.context) {
      this.context = await chromium.launchPersistentContext(
        '/home/ec2-user/.chrome-profile',
        {
          headless: process.env.APP_ENV !== 'DEV',
          args: ['--disable-blink-features=AutomationControlled'],
        },
      );
    }
    return this.context;
  }

  async onModuleDestroy() {
    if (this.context) {
      await this.context.close();
    }
  }
}
