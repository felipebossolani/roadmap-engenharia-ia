#!/usr/bin/env bash
# Renders roadmap/roadmap.html into roadmap-engenharia-ia.png with headless Chrome.
# Usage: ./roadmap/render.sh   (CHROME=/path/to/chrome to override)
set -euo pipefail

dir="$(cd "$(dirname "$0")" && pwd)"
src="file://$dir/roadmap.html"
out="$dir/../roadmap-engenharia-ia.png"
chrome="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
width=1400

# First pass: measure page height so the screenshot has no blank band.
height=$("$chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size="$width,4000" --virtual-time-budget=2000 \
  --run-all-compositor-stages-before-draw \
  --dump-dom "$src?measure" 2>/dev/null \
  | grep -oP 'data-height="\K[0-9]+')

"$chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size="$width,$height" --force-device-scale-factor=1 \
  --virtual-time-budget=2000 --screenshot="$out" "$src" 2>/dev/null

echo "$out (${width}x${height})"
