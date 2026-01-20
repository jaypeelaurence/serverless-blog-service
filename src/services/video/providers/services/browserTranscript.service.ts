import { Injectable } from '@nestjs/common';

import BrowserService from './browser.service';

@Injectable()
export default class BrowserTranscriptService {
  constructor(private readonly browserService: BrowserService) {}

  async extractTranscript(videoId: string) {
    const context = await this.browserService.getContext();
    const page = await context.newPage();

    try {
      const url = `https://www.youtube.com/watch?v=${videoId}`;

      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.setViewportSize({ width: 1366, height: 900 });
      await page.waitForTimeout(1500);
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
    // 1️⃣ If transcript already exists, stop
    const existing = await page.$('ytd-transcript-renderer');
    if (existing) return;

    // 2️⃣ Try direct visible "Show transcript" button
    const directBtn = await page.$(
      'tp-yt-paper-button:has-text("Show transcript")',
    );

    if (directBtn && (await directBtn.isVisible())) {
      await directBtn.click({ timeout: 5000 });
      return;
    }

    // 3️⃣ Try overflow menu ONLY if visible
    const menuBtn = await page.$('button[aria-label*="More"]');

    if (menuBtn && (await menuBtn.isVisible())) {
      await menuBtn.click({ timeout: 5000 });
      await page.waitForTimeout(500);

      const items = await page.$$('tp-yt-paper-item');
      for (const item of items) {
        const text = (await item.textContent())?.toLowerCase();
        if (text?.includes('transcript') && (await item.isVisible())) {
          await item.click({ timeout: 5000 });
          return;
        }
      }
    }

    // 4️⃣ STOP here — transcript not available via UI
    throw new Error('Transcript UI not available');
  }
}
