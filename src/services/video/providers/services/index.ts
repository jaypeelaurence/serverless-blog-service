import BrowserService from './browser.service';
import BrowserTranscriptService from './browserTranscript.service';
import VideoDetailsService from './videoDetails.service';
import VideoDownloadService from './videoDownload.service';
import VideoTrasncriptService from './videoTrasncrip.service';

export {
  VideoTrasncriptService,
  BrowserService,
  BrowserTranscriptService,
  VideoDownloadService,
  VideoDetailsService,
};

export default [
  VideoDownloadService,
  VideoTrasncriptService,
  BrowserService,
  BrowserTranscriptService,
  VideoDetailsService,
];
