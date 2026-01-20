import { Injectable } from '@nestjs/common';

import BrowserService from './browser.service';

@Injectable()
export default class BrowserTranscriptService {
  constructor(private readonly browser: BrowserService) {}

  async extractTranscript(page) {
    await page.waitForSelector('ytd-transcript-segment-renderer', {
      timeout: 10000,
    });

    return page.$$eval('ytd-transcript-segment-renderer', (nodes) =>
      nodes.map((n) => ({
        time: n.querySelector('.segment-timestamp')?.textContent?.trim(),
        text: n.querySelector('.segment-text')?.textContent?.trim(),
      })),
    );
  }
}
