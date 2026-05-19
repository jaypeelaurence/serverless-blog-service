# serverless-blog-service

`serverless-blog-service` is a NestJS 11 API for YouTube-powered content workflows.
It provides versioned REST endpoints for retrieving YouTube video metadata, extracting
English transcripts, and downloading audio for downstream blog or content generation
pipelines.

## Features

- Root API metadata endpoint with version and timezone information.
- Versioned video endpoints under `/api/v1/videos`.
- YouTube video detail lookup through the YouTube Data API.
- Transcript extraction through `yt-dlp`, with a Playwright Chromium fallback.
- Audio download and MP3 extraction through `yt-dlp`.
- Request validation with `class-validator`.
- Compression, session support, CORS, and request throttling.

## Tech Stack

- Node.js
- NestJS 11
- TypeScript
- Playwright Chromium
- `yt-dlp`
- YouTube Data API
- Jest
- ESLint and Prettier
- PM2

## Project Structure

```text
src/
|-- main.ts                         # Application bootstrap
|-- common/                         # Shared constants, exceptions, and response models
|-- files/                          # Runtime output directory and audio download script
|-- services/
|   |-- app/                        # Root app module, routes, interceptors, metadata endpoint
|   `-- video/                      # Video controllers, DTOs, and provider services
`-- utils/                          # Shared utility helpers

test/                               # Jest e2e configuration and specs
ecosystem.config.mjs                # PM2 process configuration
```

## API Endpoints

### App Info

```http
GET /
```

Returns the configured API version and server timezone.

Example response:

```json
{
  "data": {
    "server_timezone": "2026-05-19 14:30:00 Asia/Manila",
    "version": "0.1"
  },
  "message": "Welcome to serverless-blog-service API"
}
```

### Video Request Body

The video endpoints accept either a YouTube video ID or a full YouTube URL.

```json
{
  "id": "0b7e9460-8a19-42b4-a72f-09f1927e3d75",
  "videoId": "YOUTUBE_ID"
}
```

```json
{
  "id": "0b7e9460-8a19-42b4-a72f-09f1927e3d75",
  "videoUrl": "https://www.youtube.com/watch?v=YOUTUBE_ID"
}
```

| Field | Required | Description |
| --- | --- | --- |
| `id` | Yes | UUID used for request tracking and generated output filenames. |
| `videoId` | Required when `videoUrl` is omitted | YouTube video ID. |
| `videoUrl` | Required when `videoId` is omitted | Full YouTube video URL. |

### Get Video Details

```http
POST /api/v1/videos/details
Content-Type: application/json
```

Fetches the YouTube video `snippet`, `contentDetails`, `statistics`, and `status`
data. Requires `GOOGLE_API_KEY`.

### Transcribe Video

```http
POST /api/v1/videos/transcribe
Content-Type: application/json
```

Extracts the video's English transcript. The service first attempts extraction with
`yt-dlp`; if that fails for supported fallback cases, it opens YouTube in Playwright
Chromium and reads the transcript UI.

Example response shape:

```json
{
  "data": {
    "id": "0b7e9460-8a19-42b4-a72f-09f1927e3d75",
    "videoId": "YOUTUBE_ID",
    "content": "Full transcript text...",
    "transcript": [
      {
        "id": 1,
        "timestamps": "00:00:00,000 --> 00:00:02,000",
        "message": "Transcript segment text"
      }
    ],
    "source": "yt-dlp"
  }
}
```

`source` is either `yt-dlp` or `browser`.

### Download Audio

```http
POST /api/v1/videos/download
Content-Type: application/json
```

Downloads the best available audio stream and extracts it as MP3 for downstream
processing.

Example response shape:

```json
{
  "filePath": "/absolute/path/to/src/files/generated-file.mp3"
}
```

## Environment Variables

Create `.env` from `.env.example` and replace placeholders with environment-specific
values.

```env
APP_PORT=3000
APP_NAME=serverless-blog-service
APP_VERSION=0.1
APP_ENV=DEV
APP_TIMEZONE=Asia/Manila

SALT_SECRET=replace-with-session-secret
GOOGLE_API_KEY=replace-with-youtube-data-api-key
```

| Variable | Description |
| --- | --- |
| `APP_PORT` | Port used by the NestJS HTTP server. |
| `APP_NAME` | Service name shown in the root API response. |
| `APP_VERSION` | Service version shown in the root API response. |
| `APP_ENV` | Use `DEV` for local development behavior. |
| `APP_TIMEZONE` | Timezone used when formatting app metadata. |
| `SALT_SECRET` | Secret used by `express-session`. |
| `GOOGLE_API_KEY` | YouTube Data API key used by `/api/v1/videos/details`. |

## Prerequisites

- Node.js and npm
- `yt-dlp`
- Playwright Chromium
- YouTube Data API key
- Deno in production-like environments that use `yt-dlp --js-runtimes deno`
- Optional YouTube cookies file for production transcript and download flows

Install Playwright Chromium on a new machine:

```bash
npx playwright install chromium
```

## Installation

```bash
npm install
```

## Development

```bash
npm run start:dev
```

The API listens on `APP_PORT`.

## Scripts

| Script | Description |
| --- | --- |
| `npm run start` | Start the NestJS app. |
| `npm run start:dev` | Start the app in watch mode. |
| `npm run start:debug` | Start in debug watch mode. |
| `npm run build` | Compile TypeScript into `dist`. |
| `npm run start:prod` | Run the compiled app from `dist/main`. |
| `npm run lint` | Run ESLint with auto-fix. |
| `npm run format` | Format source and test files with Prettier. |
| `npm run test` | Run Jest unit tests. |
| `npm run test:e2e` | Run e2e tests. |
| `npm run test:cov` | Run tests with coverage. |

## Production

Build and run the compiled application:

```bash
npm run build
npm run start:prod
```

The repository also includes a PM2 configuration:

```bash
pm2 start ecosystem.config.mjs
```

Before deployment, confirm the target host has the expected runtime dependencies:

- `/usr/local/bin/yt-dlp` for non-DEV transcript extraction.
- `/home/ec2-user/cookies.txt` when YouTube cookies are required.
- `/home/ec2-user/.chrome-profile` when browser transcript fallback needs a profile.
- Deno available in the process `PATH`.

## Runtime Files

Generated subtitle and audio files are written under:

```text
src/files
```

Treat this directory as runtime storage. Do not commit generated media, subtitle
files, cookies, or secrets.

## Rate Limiting

The API uses `@nestjs/throttler` with a limit of 10 requests per 6 seconds.

