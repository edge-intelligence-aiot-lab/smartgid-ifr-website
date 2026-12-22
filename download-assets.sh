#!/usr/bin/env bash
# Optional: download the original licensed typefaces used by the Deep End visual system.
# All Smart G-ID illustrations are included locally in public/img; no external image downloads are needed.
set -euo pipefail
mkdir -p public/fonts
base="https://assets.uberdesigner.ai/deep-end"
files=(
  "LICENSE-PermanentMarker.txt" "OFL-BigShouldersDisplay.txt" "OFL-SchibstedGrotesk.txt" "OFL-SpaceMono.txt"
  "big-shoulders-display-latin-700.woff2" "big-shoulders-display-latin-800.woff2" "big-shoulders-display-latin-900.woff2"
  "big-shoulders-display-latin-ext-700.woff2" "big-shoulders-display-latin-ext-800.woff2" "big-shoulders-display-latin-ext-900.woff2"
  "permanent-marker-latin-400.woff2"
  "schibsted-grotesk-latin-400.woff2" "schibsted-grotesk-latin-500.woff2" "schibsted-grotesk-latin-700.woff2" "schibsted-grotesk-latin-800.woff2"
  "schibsted-grotesk-latin-ext-400.woff2" "schibsted-grotesk-latin-ext-500.woff2" "schibsted-grotesk-latin-ext-700.woff2" "schibsted-grotesk-latin-ext-800.woff2"
  "space-mono-latin-400.woff2" "space-mono-latin-700.woff2" "space-mono-latin-ext-400.woff2" "space-mono-latin-ext-700.woff2"
)
for file in "${files[@]}"; do
  curl -fL --retry 3 -o "public/fonts/$file" "$base/$file"
done
