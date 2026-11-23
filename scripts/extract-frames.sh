#!/usr/bin/env bash
# הופך סרטון לפריימים (תמונות WebP) בתיקיית public/frames.
# שימוש:  bash scripts/extract-frames.sh path/to/clip.mp4
# אחרי ההרצה, עדכנו את film.frameCount ב-scenes.config.ts למספר שהסקריפט מדפיס.
set -euo pipefail
IN="${1:?נא לציין קובץ וידאו, למשל: bash scripts/extract-frames.sh clip.mp4}"
OUT="public/frames"
rm -rf "$OUT" && mkdir -p "$OUT"
ffmpeg -loglevel error -i "$IN" -vf "fps=24,scale=1280:-2" -c:v libwebp -quality 72 "$OUT/f_%04d.webp"
echo "נוצרו $(ls "$OUT" | wc -l) פריימים ב-$OUT"
echo "עדכנו את frameCount ב-scenes.config.ts למספר הזה."
