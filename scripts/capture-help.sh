#!/bin/sh
# Regenerates the "How to use" screenshots (src/assets/help/step-N.webp) from the built app.
# Needs Google Chrome, ImageMagick (magick) and cwebp. Run with: bun run capture:help
set -e
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT=4179
URL="http://localhost:$PORT/help-capture.html"
OUT=src/assets/help
# Tall enough that every card is on screen without scrolling (scrolling would put cards under the sticky bars).
SIZE=1280,3200
BG='#1c191d'
TMP=$(mktemp -d)

bun run build > /dev/null
cp scripts/help-capture.html dist/
bunx --bun vite preview --port "$PORT" --strictPort > /dev/null &
PREVIEW=$!
trap 'kill $PREVIEW 2>/dev/null; rm -f dist/help-capture.html; rm -rf "$TMP"' EXIT
sleep 2

mkdir -p "$OUT"
for n in 1 2 3 4; do
  regions=$("$CHROME" --headless=new --disable-gpu --window-size=$SIZE --virtual-time-budget=5000 \
    --dump-dom "$URL?shot=$n" 2> /dev/null | sed -n 's:.*<title>\([^<]*\)</title>.*:\1:p')
  [ -n "$regions" ] || { echo "step $n: no regions reported" >&2; exit 1; }
  "$CHROME" --headless=new --disable-gpu --window-size=$SIZE --force-device-scale-factor=2 \
    --virtual-time-budget=5000 --screenshot="$TMP/full.png" "$URL?shot=$n" 2> /dev/null

  parts=""
  i=0
  for region in $regions; do
    magick "$TMP/full.png" -crop "$region" +repage "$TMP/part$i.png"
    parts="$parts $TMP/part$i.png"
    i=$((i + 1))
  done
  # Side by side with a gap, capped at 2x the overlay's image width.
  magick $parts -background "$BG" +smush 24 -resize '1040x>' "$TMP/step.png"
  cwebp -quiet -q 85 "$TMP/step.png" -o "$OUT/step-$n.webp"
  echo "step $n -> $OUT/step-$n.webp"
done
