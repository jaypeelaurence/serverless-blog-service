import BrowserService from './browser.service';
import BrowserTranscriptService from './browserTranscript.service';
import VideoDownloadService from './videoDownload.service';
import VideoTrasncriptService from './videoTrasncrip.service';

export {
  VideoTrasncriptService,
  BrowserService,
  BrowserTranscriptService,
  VideoDownloadService,
};

export default [
  VideoDownloadService,
  VideoTrasncriptService,
  BrowserService,
  BrowserTranscriptService,
];
