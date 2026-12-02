// Generates recolored base-color textures for the adidas Yeezy Boost 350 V2 GLB.
// The GLB has a single material + one photogrammetry atlas, so colorways are
// produced by recoloring that atlas: knit upper, side stripe and Boost sole are
// separated (sole via UV-space rasterization of the mesh, stripe via color).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const GLB = path.join(ROOT, 'public/models/adidas_yeezy_boost_350_v2.glb');
const OUT_DIR = path.join(ROOT, 'public/models/textures');
const SOLE_Y = Number(process.env.SOLE_Y ?? 0.42);

const buf = fs.readFileSync(GLB);
const jsonLen = buf.readUInt32LE(12);
const gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString());
const bin = buf.slice(20 + jsonLen + 8);

const prim = gltf.meshes[0].primitives[0];
const readAccessor = (index) => {
  const acc = gltf.accessors[index];
  const view = gltf.bufferViews[acc.bufferView];
  const comps = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[acc.type];
  const Ctor = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array }[acc.componentType];
  const bytes = Ctor.BYTES_PER_ELEMENT;
  const stride = view.byteStride || comps * bytes;
  const start = (view.byteOffset || 0) + (acc.byteOffset || 0);
  const out = new Ctor(acc.count * comps);
  for (let i = 0; i < acc.count; i += 1) {
    for (let c = 0; c < comps; c += 1) {
      const off = start + i * stride + c * bytes;
      out[i * comps + c] = acc.componentType === 5126 ? bin.readFloatLE(off)
        : acc.componentType === 5125 ? bin.readUInt32LE(off)
          : acc.componentType === 5123 ? bin.readUInt16LE(off) : bin.readUInt8(off);
    }
  }
  return out;
};

const pos = readAccessor(prim.attributes.POSITION);
const uv = readAccessor(prim.attributes.TEXCOORD_0);
const idx = readAccessor(prim.indices);

const imgDef = gltf.images[0];
const view = gltf.bufferViews[imgDef.bufferView];
const imgBytes = bin.slice(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
const { data: src, info } = await sharp(imgBytes).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;

// --- Sole mask: rasterize triangles whose centroid is below SOLE_Y into UV space.
const mask = new Uint8Array(W * H); // 0 = unknown, 1 = upper, 2 = sole
const raster = (a, b, c, value) => {
  const ax = uv[a * 2] * W, ay = uv[a * 2 + 1] * H;
  const bx = uv[b * 2] * W, by = uv[b * 2 + 1] * H;
  const cx = uv[c * 2] * W, cy = uv[c * 2 + 1] * H;
  const minX = Math.max(0, Math.floor(Math.min(ax, bx, cx)));
  const maxX = Math.min(W - 1, Math.ceil(Math.max(ax, bx, cx)));
  const minY = Math.max(0, Math.floor(Math.min(ay, by, cy)));
  const maxY = Math.min(H - 1, Math.ceil(Math.max(ay, by, cy)));
  const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
  if (Math.abs(den) < 1e-9) return;
  for (let y = minY; y <= maxY; y += 1) {
    for (let x = minX; x <= maxX; x += 1) {
      const px = x + 0.5, py = y + 0.5;
      const w1 = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / den;
      const w2 = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / den;
      const w3 = 1 - w1 - w2;
      if (w1 >= -0.02 && w2 >= -0.02 && w3 >= -0.02) mask[y * W + x] = value;
    }
  }
};
// Upper first, sole second so sole wins on shared boundaries.
for (const pass of [1, 2]) {
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2];
    const cy = (pos[a * 3 + 1] + pos[b * 3 + 1] + pos[c * 3 + 1]) / 3;
    const isSole = cy < SOLE_Y;
    if ((pass === 2) === isSole) raster(a, b, c, pass);
  }
}
// Dilate so bleed/padding pixels take the nearest class.
for (let it = 0; it < 8; it += 1) {
  const next = mask.slice();
  for (let y = 1; y < H - 1; y += 1) {
    for (let x = 1; x < W - 1; x += 1) {
      if (mask[y * W + x]) continue;
      const n = [mask[(y - 1) * W + x], mask[(y + 1) * W + x], mask[y * W + x - 1], mask[y * W + x + 1]].filter(Boolean);
      if (n.length) next[y * W + x] = n.sort((p, q) => q - p)[0];
    }
  }
  mask.set(next);
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const ramp = (dark, light, t) => [0, 1, 2].map((i) => lerp(dark[i], light[i], t));

const COLORWAYS = {
  yeezy_rust_stripe: {
    knit: [hex('#323030'), hex('#a6a09a')],
    stripe: [hex('#8c2b12'), hex('#e6582e')],
    sole: [hex('#969088'), hex('#e0dcd4')],
  },
  yeezy_core_black: {
    knit: [hex('#08080a'), hex('#46464c')],
    stripe: [hex('#16161a'), hex('#4a4a52')],
    sole: [hex('#0b0b0d'), hex('#3b3b41')],
  },
  yeezy_stone: {
    knit: [hex('#86796a'), hex('#d4c9b6')],
    stripe: [hex('#5f5345'), hex('#a8997f')],
    sole: [hex('#cdc4b2'), hex('#f4efe4')],
  },
  yeezy_blue_grey: {
    knit: [hex('#3e4d61'), hex('#94a4b8')],
    stripe: [hex('#b5bbc1'), hex('#eceef0')],
    sole: [hex('#bcc3ca'), hex('#f5f7f9')],
  },
};

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const [name, cfg] of Object.entries(COLORWAYS)) {
  const out = Buffer.alloc(src.length);
  for (let p = 0; p < W * H; p += 1) {
    const r = src[p * 3] / 255, g = src[p * 3 + 1] / 255, b = src[p * 3 + 2] / 255;
    if (!cfg) { out[p * 3] = src[p * 3]; out[p * 3 + 1] = src[p * 3 + 1]; out[p * 3 + 2] = src[p * 3 + 2]; continue; }
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = max === 0 ? 0 : d / max;
    let hue = 0;
    if (d > 0) {
      if (max === r) hue = ((g - b) / d) % 6;
      else if (max === g) hue = (b - r) / d + 2;
      else hue = (r - g) / d + 4;
      hue = (hue * 60 + 360) % 360;
    }
    const redness = (hue < 40 || hue > 340) ? smooth(0.35, 0.65, sat) * smooth(0.28, 0.5, max) : 0;
    const cls = mask[p];
    let rgb;
    if (cls === 2) {
      const t = clamp01((lum - 0.2) / 0.6);
      rgb = ramp(cfg.sole[0], cfg.sole[1], t);
    } else {
      const tKnit = clamp01((lum - 0.1) / 0.5);
      const knit = ramp(cfg.knit[0], cfg.knit[1], tKnit);
      const tStripe = clamp01((lum - 0.2) / 0.4);
      const stripe = ramp(cfg.stripe[0], cfg.stripe[1], tStripe);
      rgb = [0, 1, 2].map((i) => lerp(knit[i], stripe[i], redness));
    }
    out[p * 3] = Math.round(rgb[0]);
    out[p * 3 + 1] = Math.round(rgb[1]);
    out[p * 3 + 2] = Math.round(rgb[2]);
  }
  const file = path.join(OUT_DIR, `${name}.jpg`);
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 90 }).toFile(file);
  console.log('wrote', path.relative(ROOT, file));
}

// Debug mask for visual verification.
const dbg = Buffer.alloc(W * H * 3);
for (let p = 0; p < W * H; p += 1) {
  const v = mask[p] === 2 ? [255, 80, 80] : mask[p] === 1 ? [80, 160, 255] : [0, 0, 0];
  dbg[p * 3] = v[0]; dbg[p * 3 + 1] = v[1]; dbg[p * 3 + 2] = v[2];
}
if (process.env.DEBUG_MASK) {
  await sharp(dbg, { raw: { width: W, height: H, channels: 3 } }).png().toFile(process.env.DEBUG_MASK);
}
