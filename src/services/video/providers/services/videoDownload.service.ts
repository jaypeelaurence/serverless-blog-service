import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';

import { Injectable } from '@nestjs/common';
import c from 'common/constants';
import { UnprocessableEntryException } from 'common/exceptions';
import dayjs from 'dayjs';
import { VideoTranscriptionRequest } from 'services/video/requests';

@Injectable()
export default class VideoDownloadService {
  private readonly ytDlpBin = '/usr/local/bin/yt-dlp';

  constructor() {
    // Ensure output directory exists
    if (!fs.existsSync(c.OUTPUT_DIR)) {
      fs.mkdirSync(c.OUTPUT_DIR, { recursive: true });
    }
  }

  /**
   * Download AUDIO ONLY (Whisper-ready)
   */
  async downloadAudio(
    payload: VideoTranscriptionRequest,
  ): Promise<{ filePath: string }> {
    const url =
      payload.videoUrl ?? `https://www.youtube.com/watch?v=${payload.videoId}`;

    // eslint-disable-next-line max-len
    const fileBase = `${dayjs().unix()}-${payload.id}${payload.videoId ? `-${payload.videoId}` : ''}`;

    const outputTemplate = path.join(c.OUTPUT_DIR, `${fileBase}.%(ext)s`);

    try {
      await this.execYtDlp([
        '-f',
        'bestaudio',
        '--extract-audio',
        '--audio-format',
        'mp3',
        '--audio-quality',
        '0',
        '-o',
        outputTemplate,
        url,
      ]);

      const audioPath = path.join(c.OUTPUT_DIR, `${fileBase}.mp3`);

      if (!fs.existsSync(audioPath)) {
        throw new Error('Audio download failed');
      }

      return { filePath: audioPath };
    } catch (err) {
      throw new UnprocessableEntryException(err.message);
    }
  }

  /**
   * Download FULL VIDEO (optional)
   */
  async downloadVideo(videoUrl: string): Promise<{ filePath: string }> {
    const fileBase = `${dayjs().unix()}`;
    const outputTemplate = path.join(c.OUTPUT_DIR, `${fileBase}.%(ext)s`);

    try {
      await this.execYtDlp([
        '-f',
        'bestvideo*+bestaudio/best',
        '--merge-output-format',
        'mp4',
        '-o',
        outputTemplate,
        videoUrl,
      ]);

      const files = fs
        .readdirSync(c.OUTPUT_DIR)
        .filter((f) => f.startsWith(fileBase));

      if (!files.length) {
        throw new Error('Video download failed');
      }

      return {
        filePath: path.join(c.OUTPUT_DIR, files[0]),
      };
    } catch (err) {
      throw new UnprocessableEntryException(err.message);
    }
  }

  /**
   * Low-level yt-dlp executor
   */
  private execYtDlp(args: string[]): Promise<void> {
    return new Promise((resolve, reject) => {
      execFile(
        this.ytDlpBin,
        args,
        {
          env: {
            ...process.env,
            PATH: '/usr/local/bin:/usr/bin:/bin',
          },
          maxBuffer: 10 * 1024 * 1024,
        },
        (error, stdout, stderr) => {
          if (error) {
            reject(new Error(stderr || stdout || error.message));
          } else {
            resolve();
          }
        },
      );
    });
  }
}
