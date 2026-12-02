// Generates recolored textures for Vans Low-Top Side Stripe (vans_photogrammetry.glb).
// Preserves the white side stripe, white foxing/midsole, white laces, white stitching,
// tan insole, and red heel logo while recoloring the dark canvas/suede upper.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const GLB = path.join(ROOT, 'public/models/vans_photogrammetry.glb');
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
  vans_photo_black: null, // original Black / White
  vans_photo_navy: [hex('#101d33'), hex('#325180')],
  vans_photo_burgundy: [hex('#47111c'), hex('#8a283b')],
  vans_photo_green: [hex('#123021'), hex('#2d694b')],
  vans_photo_red: [hex('#6e0f15'), hex('#c4232d')],
  vans_photo_royal: [hex('#123273'), hex('#2c62c4')],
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
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = max === 0 ? 0 : (max - min) / max;

    // Only dark, low-saturation pixels belong to the black canvas/suede upper.
    const upperWeight = (1 - smooth(0.22, 0.42, lum)) * (1 - smooth(0.22, 0.42, sat));
    const t = clamp01((lum - 0.03) / 0.22);
    const recolored = ramp(colorRamp[0], colorRamp[1], t);

    out[p * 3] = Math.round(lerp(sr, recolored[0], upperWeight));
    out[p * 3 + 1] = Math.round(lerp(sg, recolored[1], upperWeight));
    out[p * 3 + 2] = Math.round(lerp(sb, recolored[2], upperWeight));
  }
  const file = path.join(OUT_DIR, `${name}.jpg`);
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 90 }).toFile(file);
  console.log('wrote', path.relative(ROOT, file));
}
