#!/usr/bin/env bash
# ממיר את התמונות מ-assets/raw-images ל-WebP בשלושה גדלים (640/1280/1920) ב-public/images.
# שימוש:  bash scripts/optimize-images.sh
# שמות הקבצים קובעים לאן כל תמונה הולכת:
#   family-* → story, vineyard-aerial → vineyard, process-* → process,
#   cellar-vault → cellar, bottle-*.png → bottles (שקוף, אחרי rembg), tour-* → tours.
#   og: public/og/og.jpg (1200x630) נחתך מ-public/frames/f_0240.webp.
set -euo pipefail
SRC=assets/raw-images
OUT=public/images
REMBG=${REMBG:-$HOME/.local/bin/rembg}

webp() { # קובץ מקור, תיקיית יעד, שם [alpha]
  local in="$1" dir="$OUT/$2" name="$3" pix="${4:-}"
  mkdir -p "$dir"
  for w in 640 1280 1920; do
    if [ -n "$pix" ]; then
      ffmpeg -loglevel error -y -i "$in" -vf "scale='min($w,iw)':-2" -c:v libwebp -pix_fmt yuva420p -quality 80 "$dir/$name-$w.webp"
    else
      ffmpeg -loglevel error -y -i "$in" -vf "scale='min($w,iw)':-2" -c:v libwebp -quality 80 "$dir/$name-$w.webp"
    fi
  done
  echo "✓ $dir/$name"
}

for f in "$SRC"/family-*.jpg; do [ -e "$f" ] && webp "$f" story "$(basename "$f" .jpg)"; done
[ -e "$SRC/vineyard-aerial.jpg" ] && webp "$SRC/vineyard-aerial.jpg" vineyard vineyard-aerial
for f in "$SRC"/process-*.jpg; do [ -e "$f" ] && webp "$f" process "$(basename "$f" .jpg)"; done
[ -e "$SRC/cellar-vault.jpg" ] && webp "$SRC/cellar-vault.jpg" cellar cellar-vault
for f in "$SRC"/tour-*.jpg; do [ -e "$f" ] && webp "$f" tours "$(basename "$f" .jpg)"; done

# בקבוקים: הסרת רקע (פעם אחת, נשמר כ-*-cut.png) ואז WebP שקוף
# אם ה-CLI של rembg לא עולה (תלויות חסרות), משתמשים ב-API שלו דרך scripts/cut-bg.py
for f in "$SRC"/bottle-*.png; do
  [ -e "$f" ] || continue
  case "$f" in *-cut.png) continue ;; esac
  cut="${f%.png}-cut.png"
  [ -e "$cut" ] || "$REMBG" i "$f" "$cut" 2>/dev/null || "$(head -1 "$REMBG" | sed 's/^#!//')" scripts/cut-bg.py "$f" "$cut"
  webp "$cut" bottles "$(basename "$f" .png)" alpha
done

# תמונת שיתוף: 1200x630 מהפריים האחרון של הסרט (הכוס בשליש)
if [ -e public/frames/f_0240.webp ]; then
  mkdir -p public/og
  ffmpeg -loglevel error -y -i public/frames/f_0240.webp -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -q:v 3 public/og/og.jpg
  echo "✓ public/og/og.jpg"
fi
