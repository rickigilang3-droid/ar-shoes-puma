// Generates high-detail recolored textures for Nike Dunk Low Retro (nike_dunk_low.glb).
// Combines the original Panda photogrammetry atlas (as the overlay-vs-base mask)
// with dunk_det.png (crisp leather grain, stitching, laces, and tongue tag shading).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const GLB = path.join(ROOT, 'public/models/nike_dunk_low.glb');
const DETAIL_PNG = path.join(ROOT, 'public/models/textures/dunk_det.png');
const OUT_DIR = path.join(ROOT, 'public/models/textures');

const buf = fs.readFileSync(GLB);
const jsonLen = buf.readUInt32LE(12);
const gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString());
const bin = buf.slice(20 + jsonLen + 8);

const imgView = gltf.bufferViews[gltf.images[0].bufferView];
const imgBytes = bin.slice(imgView.byteOffset || 0, (imgView.byteOffset || 0) + imgView.byteLength);

const { data: maskSrc, info: maskInfo } = await sharp(imgBytes).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = maskInfo.width;
const H = maskInfo.height;

const { data: detSrc } = await sharp(DETAIL_PNG)
  .resize(W, H, { fit: 'fill' })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const ramp = (dark, light, t) => [0, 1, 2].map((i) => lerp(dark[i], light[i], t));

const WHITE_BASE = [hex('#cfd1d4'), hex('#f7f7f5')];

const COLORWAYS = {
  dunk_ref_panda: {
    base: WHITE_BASE,
    overlay: [hex('#0f1013'), hex('#32343a')],
  },
  dunk_ref_unc: {
    base: WHITE_BASE,
    overlay: [hex('#3c79ba'), hex('#7eb7ed')],
  },
  dunk_ref_grey: {
    base: WHITE_BASE,
    overlay: [hex('#7c828b'), hex('#b9bfc7')],
  },
  dunk_ref_green: {
    base: WHITE_BASE,
    overlay: [hex('#094727'), hex('#1a7d4a')],
  },
  dunk_ref_white: {
    base: WHITE_BASE,
    overlay: [hex('#c7c9cc'), hex('#f5f5f3')],
  },
};

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const [name, cfg] of Object.entries(COLORWAYS)) {
  const out = Buffer.alloc(W * H * 3);
  for (let p = 0; p < W * H; p += 1) {
    const mr = maskSrc[p * 3] / 255;
    const mg = maskSrc[p * 3 + 1] / 255;
    const mb = maskSrc[p * 3 + 2] / 255;
    const maskLum = 0.299 * mr + 0.587 * mg + 0.114 * mb;

    // 1 = overlay/Swoosh/laces/heel tab (dark in Panda GLB), 0 = white base/midsole/tongue
    const overlayWeight = 1 - smooth(0.28, 0.72, maskLum);

    const dr = detSrc[p * 3] / 255;
    const dg = detSrc[p * 3 + 1] / 255;
    const db = detSrc[p * 3 + 2] / 255;
    const detailLum = 0.299 * dr + 0.587 * dg + 0.114 * db;

    const tBase = clamp01((detailLum - 0.52) / 0.38);
    const tOver = clamp01((detailLum - 0.28) / 0.42);

    const baseRgb = ramp(cfg.base[0], cfg.base[1], tBase);
    const overRgb = ramp(cfg.overlay[0], cfg.overlay[1], tOver);

    out[p * 3] = Math.round(lerp(baseRgb[0], overRgb[0], overlayWeight));
    out[p * 3 + 1] = Math.round(lerp(baseRgb[1], overRgb[1], overlayWeight));
    out[p * 3 + 2] = Math.round(lerp(baseRgb[2], overRgb[2], overlayWeight));
  }
  const file = path.join(OUT_DIR, `${name}.jpg`);
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 92 }).toFile(file);
  console.log('wrote', path.relative(ROOT, file));
}
