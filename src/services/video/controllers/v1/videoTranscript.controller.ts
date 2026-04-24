import { Body, Post } from '@nestjs/common';
import { ExtendedController } from '@yuriyempty/nestjs-extended-controller';
import { Response } from 'common/models';
import { VideoTrasncriptService } from 'services/video/providers/services';
import VideoDetailsService from 'services/video/providers/services/videoDetails.service';
import VideoDownloadService from 'services/video/providers/services/videoDownload.service';
import { VideoTranscriptionRequest } from 'services/video/requests';

import { VersionControllers } from '../video.controller';

@ExtendedController({
  parent: VersionControllers.v1,
})
export default class VideoTrasncriptController {
  constructor(
    private readonly videoTranscriptService: VideoTrasncriptService,
    private readonly videoDownloadService: VideoDownloadService,
    private readonly videoDetailsService: VideoDetailsService,
  ) {
    this.videoTranscriptService = videoTranscriptService;
    this.videoDownloadService = videoDownloadService;
    this.videoDetailsService = videoDetailsService;
  }

  @Post('transcribe')
  async transcribeVideo(
    @Body() payload: VideoTranscriptionRequest,
  ): Promise<Response> {
    return await this.videoTranscriptService.transcribeVideo(payload);
  }

  @Post('download')
  async downloadVideo(
    @Body() payload: VideoTranscriptionRequest,
  ): Promise<Response> {
    return await this.videoDownloadService.downloadAudio(payload);
  }

  @Post('details')
  async getVideoDetails(
    @Body() payload: VideoTranscriptionRequest,
  ): Promise<Response> {
    return await this.videoDetailsService.getVideoDetails(payload);
  }
}
