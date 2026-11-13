/**
 * Real-time checkerboard & luma-chroma keyer with edge color decontamination (despill).
 * Used as a fallback when native VP9 alpha WebM is not active, and unit-tested
 * for deterministic background removal and edge unmixing.
 */

export function isNeutralBackgroundPixel(r: number, g: number, b: number): boolean {
  const max = r > g ? (r > b ? r : b) : g > b ? g : b;
  const min = r < g ? (r < b ? r : b) : g < b ? g : b;
  const sat = max - min;
  return sat <= 20 && min >= 168;
}

export function applyCheckerboardKey(
  data: Uint8ClampedArray,
  width: number,
  height: number
): void {
  const totalPixels = width * height;
  if (totalPixels === 0 || data.length < totalPixels * 4) return;

  const letterboxMargin = height >= 64 ? Math.ceil(height * 0.068) : 0;
  const topLetterboxEnd = letterboxMargin;
  const bottomLetterboxStart = height - letterboxMargin;

  const coreMinX = Math.floor(width * 0.45);
  const coreMaxX = Math.ceil(width * 0.55);
  const coreMinY = Math.floor(height * 0.26);
  const coreMaxY = Math.ceil(height * 0.60);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * width;

    if (y < topLetterboxEnd || y >= bottomLetterboxStart) {
      for (let x = 0; x < width; x++) {
        data[(rowOffset + x) * 4 + 3] = 0;
      }
      continue;
    }

    const inCoreY = y >= coreMinY && y <= coreMaxY;

    for (let x = 0; x < width; x++) {
      const idx = (rowOffset + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const max = r > g ? (r > b ? r : b) : g > b ? g : b;
      const min = r < g ? (r < b ? r : b) : g < b ? g : b;
      const sat = max - min;

      // Preserve saturated yellow tennis ball, warm skin tones, and dark navy dress
      if (sat > 30 || min < 148) {
        continue;
      }

      const inCore = inCoreY && x >= coreMinX && x <= coreMaxX;

      if (!inCore) {
        if (sat <= 22 && min >= 166) {
          data[idx + 3] = 0;
        } else {
          // Smooth anti-aliased edge ramp + color decontamination (unmix grey/white background)
          const satFactor = Math.max(0, Math.min(1, (sat - 22) / 10));
          const lumFactor = Math.max(0, Math.min(1, (166 - min) / 18));
          const alpha = Math.max(satFactor, lumFactor);
          const invA = 1 - alpha;
          if (alpha > 0.05 && alpha < 0.95) {
            // Unmix neutral ~225 background spill from edge RGB
            data[idx] = Math.max(0, Math.min(255, Math.round((r - invA * 225) / alpha)));
            data[idx + 1] = Math.max(
              0,
              Math.min(255, Math.round((g - invA * 225) / alpha))
            );
            data[idx + 2] = Math.max(
              0,
              Math.min(255, Math.round((b - invA * 225) / alpha))
            );
          }
          data[idx + 3] = Math.round(data[idx + 3] * alpha);
        }
      } else {
        const lum = (r + g + b) * 0.3333;
        let hasGridStep = false;
        const steps = [5, 9, 14];

        for (let s = 0; s < steps.length; s++) {
          const d = steps[s];
          const coords = [
            x - d >= 0 ? (rowOffset + (x - d)) * 4 : -1,
            x + d < width ? (rowOffset + (x + d)) * 4 : -1,
            y - d >= topLetterboxEnd ? ((y - d) * width + x) * 4 : -1,
            y + d < bottomLetterboxStart ? ((y + d) * width + x) * 4 : -1,
          ];

          for (let c = 0; c < 4; c++) {
            const nIdx = coords[c];
            if (nIdx < 0) continue;
            const nr = data[nIdx];
            const ng = data[nIdx + 1];
            const nb = data[nIdx + 2];
            const nMax = nr > ng ? (nr > nb ? nr : nb) : ng > nb ? ng : nb;
            const nMin = nr < ng ? (nr < nb ? nr : nb) : ng < nb ? ng : nb;
            if (nMax - nMin <= 22 && nMin >= 164) {
              const nLum = (nr + ng + nb) * 0.3333;
              if (Math.abs(lum - nLum) >= 12) {
                hasGridStep = true;
                break;
              }
            }
          }
          if (hasGridStep) break;
        }

        if (hasGridStep && sat <= 22 && min >= 164) {
          data[idx + 3] = 0;
        }
      }
    }
  }
}
