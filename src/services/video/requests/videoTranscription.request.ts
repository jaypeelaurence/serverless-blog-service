import {
  IsNotEmpty,
  IsString,
  IsUrl,
  IsUUID,
  ValidateIf,
} from 'class-validator';

export default class VideoTranscriptionRequest {
  @IsUrl()
  @ValidateIf((o) => !o.videoId)
  @IsNotEmpty()
  videoUrl?: string;

  @IsString()
  @ValidateIf((o) => !o.videoUrl)
  @IsNotEmpty()
  videoId?: string;

  @IsNotEmpty()
  @IsUUID()
  id: string;
}
