import { Injectable } from '@nestjs/common';

import BrowserService from './browser.service';

@Injectable()
export default class BrowserTranscriptService {
  constructor(private readonly browserService: BrowserService) {}

  async extractTranscript(videoId: string) {
    const context = await this.browserService.getContext();
    if (!context) {
      throw new Error('Browser context not initialized');
    }

    const page = await context.newPage();
    if (!page) {
      throw new Error('Failed to create browser page');
    }

    try {
      await page.goto(`https://www.youtube.com/watch?v=${videoId}`, {
        waitUntil: 'networkidle',
      });

      // Safe transcript open (robust)
      await this.openTranscript(page);

      await page.waitForSelector('ytd-transcript-segment-renderer', {
        timeout: 15000,
      });

      const transcript = await page.$$eval(
        'ytd-transcript-segment-renderer',
        (nodes) =>
          nodes.map((n) => ({
            time: n.querySelector('.segment-timestamp')?.textContent?.trim(),
            text: n.querySelector('.segment-text')?.textContent?.trim(),
          })),
      );

      return transcript;
    } finally {
      await page.close();
    }
  }

  /* ---------- Robust transcript opener ---------- */

  private async openTranscript(page) {
    // Already open?
    if (await page.$('ytd-transcript-renderer')) return;

    // Direct button
    const direct = await page.$(
      'tp-yt-paper-button:has-text("Show transcript")',
    );
    if (direct) {
      await direct.click();
      return;
    }

    // Overflow menu
    const menu =
      (await page.$('button[aria-label*="More"]')) ||
      (await page.$('ytd-menu-renderer button'));

    if (menu) {
      await menu.click();
      await page.waitForTimeout(500);

      const item = await page.$('tp-yt-paper-item:has-text("Show transcript")');
      if (item) {
        await item.click();
        return;
      }
    }

    throw new Error('Transcript UI not available');
  }
}
