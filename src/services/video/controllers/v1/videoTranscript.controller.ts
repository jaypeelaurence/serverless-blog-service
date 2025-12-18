import { Body, Post } from '@nestjs/common';
import { ExtendedController } from '@yuriyempty/nestjs-extended-controller';
import { Response } from 'common/models';
import { VideoTrasncriptService } from 'services/video/providers/services';
import { VideoTranscriptionRequest } from 'services/video/requests';

import { VersionControllers } from '../video.controller';

@ExtendedController({
  parent: VersionControllers.v1,
  path: 'transcripts',
})
export default class VideoTrasncriptController {
  constructor(private readonly videoTranscriptService: VideoTrasncriptService) {
    this.videoTranscriptService = videoTranscriptService;
  }

  @Post()
  async index(@Body() payload: VideoTranscriptionRequest): Promise<Response> {
    return await this.videoTranscriptService.transcribeVideo(payload);
  }
}
