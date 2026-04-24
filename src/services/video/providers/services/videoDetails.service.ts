import { Injectable } from '@nestjs/common';
import { UnprocessableEntryException } from 'common/exceptions';
import { Response } from 'common/models';
import { VideoTranscriptionRequest } from 'services/video/requests';

@Injectable()
export default class VideoDetailsService {
  private readonly apiBase = 'https://www.googleapis.com/youtube/v3/videos';

  private extractVideoId(payload: VideoTranscriptionRequest): string {
    if (payload.videoId) return payload.videoId;

    const url = payload.videoUrl ?? '';
    const match = url.match(
      // eslint-disable-next-line max-len
      /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
    );

    if (!match) {
      throw new UnprocessableEntryException('Invalid YouTube video URL or ID');
    }

    return match[1];
  }

  public async getVideoDetails(
    payload: VideoTranscriptionRequest,
  ): Promise<Response> {
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      throw new UnprocessableEntryException('GOOGLE_API_KEY is not configured');
    }

    const videoId = this.extractVideoId(payload);

    const params = new URLSearchParams({
      part: 'snippet,contentDetails,statistics,status',
      id: videoId,
      key: apiKey,
    });

    try {
      const res = await fetch(`${this.apiBase}?${params.toString()}`);

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`YouTube API error (${res.status}): ${errBody}`);
      }

      const data = (await res.json()) as { items?: any[] };

      if (!data.items || data.items.length === 0) {
        throw new Error('Video not found');
      }

      return {
        data: data.items[0],
      };
    } catch (err) {
      throw new UnprocessableEntryException(err.message);
    }
  }
}
