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
  private readonly downloadScript = path.resolve(
    'src/files/init.downloadAudio.sh',
  );

  constructor() {
    // Ensure output directory exists
    if (!fs.existsSync(c.OUTPUT_DIR)) {
      fs.mkdirSync(c.OUTPUT_DIR, { recursive: true });
    }
  }

  /**
   * Download AUDIO ONLY (Whisper-ready) via bash script
   */
  async downloadAudio(
    payload: VideoTranscriptionRequest,
  ): Promise<{ filePath: string }> {
    const url =
      payload.videoUrl ?? `https://www.youtube.com/watch?v=${payload.videoId}`;

    const fileBase = `${dayjs().unix()}-${payload.id}${
      payload.videoId ? `-${payload.videoId}` : ''
    }`;

    try {
      await this.execDownloadScript(url, c.OUTPUT_DIR, fileBase);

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
   * Execute bash download script
   */
  private execDownloadScript(
    videoUrl: string,
    outputDir: string,
    fileBase: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      execFile(
        this.downloadScript,
        [videoUrl, outputDir, fileBase],
        {
          env: {
            ...process.env,
            PATH: '/home/ec2-user/.deno/bin:/usr/local/bin:/usr/bin:/bin',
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
