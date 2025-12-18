import path from 'path';

const CACHE_TTL = 10 /* secs */ * 1000;
const DATE_FORMAT = 'YYYY-MM-DD HH:mm:ss';
const OUTPUT_DIR = path.resolve('./src/files');

export default {
  CACHE_TTL,
  DATE_FORMAT,
  OUTPUT_DIR,
};
