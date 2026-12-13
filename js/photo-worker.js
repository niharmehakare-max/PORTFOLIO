// One still per worker. All processing stays at the captured PNG's resolution.
self.onmessage = async ({ data }) => {
  try {
    const bitmap = await createImageBitmap(data);
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    develop(image);
    ctx.putImageData(image, 0, 0);
    self.postMessage(await canvas.convertToBlob({ type: 'image/png' }));
  } catch {
    // The caller keeps the original available even if decoding or encoding fails.
    self.postMessage(null);
  }
};

// Separable running sums keep the cost per pixel independent of blur radius.
function blur(channel, scratch, width, height, radius) {
  const diameter = 2 * radius + 1;
  function pass(src, dst, lines, length, stride, step) {
    for (let line = 0; line < lines; line++) {
      const start = line * step;
      let sum = src[start] * (radius + 1);
      for (let i = 1; i <= radius; i++) sum += src[start + i * stride];
      for (let i = 0; i < length; i++) {
        dst[start + i * stride] = sum / diameter;
        sum += src[start + Math.min(length - 1, i + radius + 1) * stride]
             - src[start + Math.max(0, i - radius) * stride];
      }
    }
  }
  pass(channel, scratch, height, width, 1, width);
  pass(scratch, channel, width, height, width, 1);
}

function develop({ data, width, height }) {
  const count = width * height;
  const luma = new Uint8ClampedArray(count);
  const glow = new Uint8ClampedArray(count);
  const scratch = new Uint8ClampedArray(count);
  for (let i = 0, p = 0; i < count; i++, p += 4) {
    const light = 0.213 * data[p] + 0.715 * data[p + 1] + 0.072 * data[p + 2];
    luma[i] = light;
    // Only bright sources contribute to the soft halo around lanterns and sunlit leaves.
    glow[i] = Math.max(0, light - 176) ** 2 / 25;
  }

  const base = luma.slice();
  const radius = Math.min(width - 1, height - 1, Math.max(1, Math.round(Math.max(width, height) / 220)));
  blur(base, scratch, width, height, radius);
  blur(glow, scratch, width, height, radius);
  blur(glow, scratch, width, height, radius);

  let seed = 12345;
  for (let y = 0; y < height; y++) {
    const dy = (2 * y + 1) / height - 1;
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const p = 4 * i;
      const light = luma[i];
      const t = light / 255;
      const mid = 4 * t * (1 - t);
      // Sharpen texture, but soften stair steps where a hard edge crosses both axes.
      let detail = 0;
      if (x && y && x < width - 1 && y < height - 1) {
        const left = luma[i - 1], right = luma[i + 1];
        const up = luma[i - width], down = luma[i + width];
        const fine = light - (left + right + up + down) / 4;
        const diagonal = Math.min(Math.abs(left - right), Math.abs(up - down));
        detail = diagonal > 65 ? -0.36 * fine : 0.38 * fine / (1 + fine * fine / 225);
      }
      const local = light - base[i];
      const texture = detail + 0.22 * local / (1 + local * local / 900);

      // A gentle contrast curve, a soft lens falloff and fine monochrome film grain.
      const dx = (2 * x + 1) / width - 1;
      const falloff = 1 - 0.045 * (dx * dx + dy * dy) ** 2;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const grain = (seed / 4294967296 - 0.5) * 3.6 * mid;
      const tone = light + (t - 0.46) * 33 * mid - 5 * t ** 4 + texture + grain;
      const saturation = 0.96 + 0.08 * mid;
      const shadow = (1 - t) ** 2;
      const warmth = mid * t;
      const bloom = glow[i] * 0.085 * (1 - t);
      data[p]     = (tone + (data[p]     - light) * saturation + 3 * shadow + 12 * warmth + bloom) * falloff;
      data[p + 1] = (tone + (data[p + 1] - light) * saturation + 6 * shadow +  3 * warmth + bloom * 0.86) * falloff;
      data[p + 2] = (tone + (data[p + 2] - light) * saturation + 9 * shadow -  8 * warmth + bloom * 0.72) * falloff;
    }
  }
}
