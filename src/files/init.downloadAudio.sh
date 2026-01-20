#!/usr/bin/env bash
set -e

VIDEO_URL="$1"
OUTPUT_DIR="$2"

yt-dlp \
  --js-runtimes deno \
  --cookies /home/ec2-user/cookies.txt \
  -f bestaudio \
  --extract-audio \
  --audio-format mp3 \
  --audio-quality 0 \
  -o "${OUTPUT_DIR}/%(id)s.%(ext)s" \
  "$VIDEO_URL"