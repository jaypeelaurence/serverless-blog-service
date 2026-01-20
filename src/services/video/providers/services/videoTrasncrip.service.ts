import fs from 'fs';
import path from 'path';

import { Injectable } from '@nestjs/common';
import c from 'common/constants';
import { UnprocessableEntryException } from 'common/exceptions';
import { Response } from 'common/models';
import dayjs from 'dayjs';
import { VideoTranscriptionRequest } from 'services/video/requests';
import YTDlpWrap from 'yt-dlp-wrap';

@Injectable()
export default class VideoTrasncripService {
  private ytdlp: YTDlpWrap;

  constructor() {
    this.ytdlp =
      process.env.APP_ENV === 'DEV'
        ? new YTDlpWrap()
        : new YTDlpWrap('/usr/local/bin/yt-dlp');
  }

  private async parseSubtitles(str: string): Promise<Record<string, any>[]> {
    const blocks = str.trim().split(/\n\s*\n/); // split by empty lines

    const result: Record<string, any>[] = [];

    for (const block of blocks) {
      const lines = block
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      if (lines.length < 3) continue;

      const id = Number(lines[0]);
      const timestamps = lines[1];
      const message = lines.slice(2).join(' ');

      if (!Number.isNaN(id)) {
        result.push({
          id,
          timestamps,
          message,
        });
      }
    }

    return result;
  }

  private async srtToText(srt) {
    return srt
      .split('\n')
      .filter((l) => !/^\d+$/.test(l))
      .filter((l) => !/^\d{2}:\d{2}:\d{2}/.test(l))
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  public async transcribeVideo(
    payload: VideoTranscriptionRequest,
  ): Promise<Response> {
    try {
      const url =
        payload?.videoUrl ??
        `https://www.youtube.com/watch?v=${payload?.videoId}`;

      const fileName = `${dayjs().unix()}-${payload.id}-${payload?.videoId}`;

      await this.ytdlp.execPromise([
        url,
        ...(process.env.APP_ENV === 'DEV'
          ? [
              '--skip-download',
              '--write-auto-sub',
              '--write-subs',
              '--sub-lang',
              'en',
              '--convert-subs',
              'srt',
              '-o',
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

              '-o',
            ]),
        path.join(c.OUTPUT_DIR, `${fileName}.%(ext)s`),
      ]);

      const srtPath = path.join(c.OUTPUT_DIR, `${fileName}.en.srt`);

      if (!fs.existsSync(srtPath))
        throw new UnprocessableEntryException('Transcription not available');

      return {
        data: {
          ...payload,
          content: await this.srtToText(fs.readFileSync(srtPath, 'utf8')),
          transcript: await this.parseSubtitles(
            fs.readFileSync(srtPath, 'utf8'),
          ),
        },
      };
    } catch (err) {
      throw new UnprocessableEntryException(err.message);
    }
  }
}
