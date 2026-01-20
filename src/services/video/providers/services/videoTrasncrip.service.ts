import fs from 'fs';
import path from 'path';

import { Injectable } from '@nestjs/common';
import c from 'common/constants';
import { UnprocessableEntryException } from 'common/exceptions';
import { Response } from 'common/models';
import dayjs from 'dayjs';
import { VideoTranscriptionRequest } from 'services/video/requests';
import YTDlpWrap from 'yt-dlp-wrap';

import BrowserTranscriptService from './browserTranscript.service';

/* =========================
   Helpers
========================= */

function shouldFallbackToBrowser(err: Error): boolean {
  const msg = err?.message ?? '';
  return (
    msg.includes('not a bot') ||
    msg.includes('PO token') ||
    msg.includes('n challenge') ||
    msg.includes('Requested format is not available') ||
    msg.includes('Transcription not available')
  );
}

/* =========================
   Service
========================= */

@Injectable()
export default class VideoTranscriptService {
  private readonly ytdlp: YTDlpWrap;
  private readonly isDev = process.env.APP_ENV === 'DEV';

  constructor(private readonly browserTranscript: BrowserTranscriptService) {
    this.ytdlp = this.isDev
      ? new YTDlpWrap()
      : new YTDlpWrap('/usr/local/bin/yt-dlp');
  }

  /* ---------- yt-dlp runner ---------- */

  private async runYtDlp(url: string, fileBase: string): Promise<string> {
    const outputTemplate = path.join(c.OUTPUT_DIR, `${fileBase}.%(ext)s`);

    await this.ytdlp.execPromise([
      url,
      ...(this.isDev
        ? [
            '--skip-download',
            '--write-auto-sub',
            '--write-subs',
            '--sub-lang',
            'en',
            '--convert-subs',
            'srt',
          ]
        : [
            '--js-runtimes',
            'deno',
            '--cookies',
            '/home/ec2-user/cookies.txt',
            '--skip-download',
            '--write-auto-sub',
            '--write-subs',
            '--sub-lang',
            'en',
            '--convert-subs',
            'srt',
          ]),
      '-o',
      outputTemplate,
    ]);

    const srtPath = path.join(c.OUTPUT_DIR, `${fileBase}.en.srt`);

    if (!fs.existsSync(srtPath)) {
      throw new Error('Transcription not available');
    }

    return fs.readFileSync(srtPath, 'utf8');
  }

  /* ---------- Parsing ---------- */

  private parseSubtitles(srt: string) {
    return srt
      .trim()
      .split(/\n\s*\n/)
      .map((block) => {
        const lines = block
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

        if (lines.length < 3) return null;

        const id = Number(lines[0]);
        if (Number.isNaN(id)) return null;

        return {
          id,
          timestamps: lines[1],
          message: lines.slice(2).join(' '),
        };
      })
      .filter(Boolean);
  }

  private srtToText(srt: string): string {
    return srt
      .split('\n')
      .filter((l) => !/^\d+$/.test(l))
      .filter((l) => !/^\d{2}:\d{2}:\d{2}/.test(l))
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ---------- Response ---------- */

  private buildResponse(
    payload: VideoTranscriptionRequest,
    transcript: any[],
    content: string,
    source: 'yt-dlp' | 'browser',
  ): Response {
    return {
      data: {
        ...payload,
        content,
        transcript,
        source,
      },
    };
  }

  /* ---------- Public API ---------- */

  public async transcribeVideo(
    payload: VideoTranscriptionRequest,
  ): Promise<Response> {
    const url =
      payload.videoUrl ?? `https://www.youtube.com/watch?v=${payload.videoId}`;

    // eslint-disable-next-line max-len
    const fileBase = `${dayjs().unix()}-${payload.id}${payload.videoId ? `-${payload.videoId}` : ''}`;

    /* 1️⃣ Try yt-dlp */
    try {
      const srt = await this.runYtDlp(url, fileBase);
      const transcript = this.parseSubtitles(srt);

      return this.buildResponse(
        payload,
        transcript,
        this.srtToText(srt),
        'yt-dlp',
      );
    } catch (err) {
      if (!shouldFallbackToBrowser(err)) {
        throw new UnprocessableEntryException(err.message);
      }
    }

    /* 2️⃣ Browser fallback */
    try {
      const transcript = await this.browserTranscript.extractTranscript(
        payload.videoId as string,
      );

      if (!transcript || transcript.length === 0) {
        throw new Error('Transcription not available');
      }

      return this.buildResponse(
        payload,
        transcript.map((t, i) => ({
          id: i + 1,
          timestamps: t.time ?? '',
          message: t.text,
        })),
        transcript.map((t) => t.text).join(' '),
        'browser',
      );
    } catch (err) {
      throw new UnprocessableEntryException(err.message);
    }
  }
}
