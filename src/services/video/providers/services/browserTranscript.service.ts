import { Injectable } from '@nestjs/common';

import BrowserService from './browser.service';

@Injectable()
export default class BrowserTranscriptService {
  constructor(private readonly browser: BrowserService) {}

  async extractTranscript(videoId: string) {
    const context = await this.browser.getContext();
    const page = await context.newPage();

    await page.goto(`https://www.youtube.com/watch?v=${videoId}`, {
      waitUntil: 'networkidle',
    });

    await page.click('button[aria-label="More actions"]');
    await page.click('text=Show transcript');

    const transcript = await page.$$eval(
      'ytd-transcript-segment-renderer',
      (nodes) =>
        nodes.map((n) => ({
          time: n.querySelector('.segment-timestamp')?.textContent,
          text: n.querySelector('.segment-text')?.textContent,
        })),
    );

    await page.close();
    return transcript;
  }
}
