// Generates clean recolored textures for PUMA Suede (public/models/puma_suede.glb).
// Uses hue + red-dominance masking so ONLY the red suede upper and laces are recolored,
// keeping the cream Formstrip, midsole, waffle outsole, green tongue label, gold foil,
// white lining, and insole 100% clean without speckles or blotches.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const GLB = path.join(ROOT, 'public/models/puma_suede.glb');
const OUT_DIR = path.join(ROOT, 'public/models/textures');

const buf = fs.readFileSync(GLB);
const jsonLen = buf.readUInt32LE(12);
const gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString());
const bin = buf.slice(20 + jsonLen + 8);

const imgDef = gltf.images[0];
const view = gltf.bufferViews[imgDef.bufferView];
const imgBytes = bin.slice(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
const { data: src, info } = await sharp(imgBytes).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const ramp = (dark, light, t) => [0, 1, 2].map((i) => lerp(dark[i], light[i], t));

const COLORWAYS = {
  puma_suede_classic: null, // original Red Suede
  puma_suede_black: [hex('#121316'), hex('#37393f')],
  puma_suede_blue: [hex('#132d63'), hex('#3263bd')],
  puma_suede_green: [hex('#103624'), hex('#2c7350')],
};

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const [name, colorRamp] of Object.entries(COLORWAYS)) {
  const out = Buffer.alloc(src.length);
  for (let p = 0; p < W * H; p += 1) {
    const sr = src[p * 3], sg = src[p * 3 + 1], sb = src[p * 3 + 2];
    if (!colorRamp) {
      out[p * 3] = sr; out[p * 3 + 1] = sg; out[p * 3 + 2] = sb;
      continue;
    }
    const r = sr / 255, g = sg / 255, b = sb / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    const sat = max === 0 ? 0 : d / max;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    let hue = 0;
    if (d > 0) {
      if (max === r) hue = ((g - b) / d) % 6;
      else if (max === g) hue = (b - r) / d + 2;
      else hue = (r - g) / d + 4;
      hue = (hue * 60 + 360) % 360;
    }

    // Red suede has strong red dominance (r - max(g,b) > ~0.18) and red/crimson hue.
    // Cream Formstrip, sole, and white lining have low red dominance & low saturation.
    const isRedHue = (hue >= 332 || hue <= 20);
    const redDom = r - Math.max(g, b);
    const suedeWeight = isRedHue
      ? smooth(0.10, 0.24, redDom) * smooth(0.28, 0.48, sat)
      : 0;

    // Preserve suede nap/grain & shading using original luminance
    const t = clamp01((lum - 0.14) / 0.36);
    const recolored = ramp(colorRamp[0], colorRamp[1], t);

    out[p * 3] = Math.round(lerp(sr, recolored[0], suedeWeight));
    out[p * 3 + 1] = Math.round(lerp(sg, recolored[1], suedeWeight));
    out[p * 3 + 2] = Math.round(lerp(sb, recolored[2], suedeWeight));
  }
  const file = path.join(OUT_DIR, `${name}.jpg`);
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 92 }).toFile(file);
  console.log('wrote', path.relative(ROOT, file));
}
