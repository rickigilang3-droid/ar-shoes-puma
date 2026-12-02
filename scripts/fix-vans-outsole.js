// Repairs the Vans Low-Top Side Stripe outsole ("Vans reference outsole") inside
// public/models/vans_photogrammetry.glb so it fits snugly inside the white foxing
// rim, follows the toe-spring curve, and removes black/white border artifacts.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const GLB = path.join(ROOT, 'public/models/vans_photogrammetry.glb');

const buf = fs.readFileSync(GLB);
const jsonLen = buf.readUInt32LE(12);
const gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString());
const bin = buf.slice(20 + jsonLen + 8);

const readAccessor = (index) => {
  const acc = gltf.accessors[index];
  const view = gltf.bufferViews[acc.bufferView];
  const comps = { SCALAR: 1, VEC2: 2, VEC3: 3 }[acc.type];
  const Ctor = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array }[acc.componentType];
  const bytes = Ctor.BYTES_PER_ELEMENT;
  const stride = view.byteStride || comps * bytes;
  const start = (view.byteOffset || 0) + (acc.byteOffset || 0);
  const out = [];
  for (let i = 0; i < acc.count; i += 1) {
    const row = [];
    for (let c = 0; c < comps; c += 1) {
      const off = start + i * stride + c * bytes;
      row.push(acc.componentType === 5126 ? bin.readFloatLE(off)
        : acc.componentType === 5125 ? bin.readUInt32LE(off) : bin.readUInt16LE(off));
    }
    out.push(comps === 1 ? row[0] : row);
  }
  return out;
};

// Compute world-space positions of mesh 0 (the photogrammetry shoe)
const m0 = readAccessor(gltf.meshes[0].primitives[0].attributes.POSITION);
const n0 = gltf.nodes[0].matrix;
const n1 = gltf.nodes[1].matrix;
const mul = (m, p) => [
  m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
  m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
  m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
];
const w0 = m0.map((p) => mul(n0, mul(n1, p)));

// Sample bottom rim of mesh0 across Z slices from heel to toe
const Z_SLICES = 44;
const X_COLS = 8;
const Z_MIN = -0.565;
const Z_MAX = 0.705;

const slices = [];
for (let iz = 0; iz <= Z_SLICES; iz += 1) {
  const z = Z_MIN + (Z_MAX - Z_MIN) * (iz / Z_SLICES);
  const band = w0.filter((p) => Math.abs(p[2] - z) < 0.032);
  if (band.length < 4) continue;
  const minY = Math.min(...band.map((p) => p[1]));
  const rim = band.filter((p) => p[1] < minY + 0.018);
  const rawMinX = Math.min(...rim.map((p) => p[0]));
  const rawMaxX = Math.max(...rim.map((p) => p[0]));
  const width = rawMaxX - rawMinX;
  if (width < 0.03) continue;
  // Tuck inward by 8mm (and slightly more at very tips) so sole never pokes out of white foxing
  const endFactor = (iz <= 2 || iz >= Z_SLICES - 2) ? 0.16 : 0.08;
  const inset = Math.min(0.014, Math.max(0.008, width * endFactor));
  // Sit 1.5mm above minY (inside the bottom rim)
  slices.push({
    z,
    minX: rawMinX + inset,
    maxX: rawMaxX - inset,
    y: minY + 0.0015,
  });
}

// Smooth X bounds and Y slightly along Z to eliminate photogrammetry jitter
const smoothed = slices.map((s, i) => {
  const prev = slices[Math.max(0, i - 1)];
  const next = slices[Math.min(slices.length - 1, i + 1)];
  return {
    z: s.z,
    minX: (prev.minX + s.minX * 2 + next.minX) / 4,
    maxX: (prev.maxX + s.maxX * 2 + next.maxX) / 4,
    y: (prev.y + s.y * 2 + next.y) / 4,
  };
});

// Build grid vertices & indices for mesh 1
const positions = [];
const normals = [];
const uvs = [];
const indices = [];

for (let r = 0; r < smoothed.length; r += 1) {
  const s = smoothed[r];
  const v = 1 - r / (smoothed.length - 1); // 1 at heel -> 0 at toe
  for (let c = 0; c <= X_COLS; c += 1) {
    const t = c / X_COLS;
    const x = s.minX + (s.maxX - s.minX) * t;
    positions.push(x, s.y, s.z);
    normals.push(0, -1, 0);
    // Map U into [0.10, 0.90] and V into [0.04, 0.96] to stay cleanly inside the waffle pattern
    const u = 0.10 + 0.80 * (1 - t);
    const vv = 0.04 + 0.92 * v;
    uvs.push(u, vv);
  }
}

const strideCols = X_COLS + 1;
for (let r = 0; r < smoothed.length - 1; r += 1) {
  for (let c = 0; c < X_COLS; c += 1) {
    const a = r * strideCols + c;
    const b = a + 1;
    const d = (r + 1) * strideCols + c;
    const e = d + 1;
    // Downward-facing winding (outsole faces -Y)
    indices.push(a, b, d, b, e, d);
  }
}

// Clean image[1] (outsole texture): replace black/white border artifacts with gum brown (#9c6b42)
const img1View = gltf.bufferViews[gltf.images[1].bufferView];
const img1Bytes = bin.slice(img1View.byteOffset || 0, (img1View.byteOffset || 0) + img1View.byteLength);
const { data: rawImg1, info: info1 } = await sharp(img1Bytes).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const gum = [156, 107, 66];
for (let i = 0; i < info1.width * info1.height; i += 1) {
  const r = rawImg1[i * 3], g = rawImg1[i * 3 + 1], b = rawImg1[i * 3 + 2];
  const x = i % info1.width;
  const lum = (r + g + b) / 3;
  // Replace near-black borders or extreme right-edge white strips with clean gum rubber
  if (lum < 28 || x > info1.width - 14 || x < 10) {
    rawImg1[i * 3] = gum[0];
    rawImg1[i * 3 + 1] = gum[1];
    rawImg1[i * 3 + 2] = gum[2];
  }
}
const cleanOutsolePng = await sharp(rawImg1, { raw: { width: info1.width, height: info1.height, channels: 3 } })
  .png({ compressionLevel: 9 })
  .toBuffer();

// Rebuild GLB keeping mesh 0, image 0, samplers, nodes, and replacing mesh 1 buffers + image 1
const posBuf = Buffer.from(new Float32Array(positions).buffer);
const normBuf = Buffer.from(new Float32Array(normals).buffer);
const uvBuf = Buffer.from(new Float32Array(uvs).buffer);
const idxBuf = Buffer.from(new Uint16Array(indices).buffer);

const pad4 = (b) => {
  const rem = b.length % 4;
  return rem === 0 ? b : Buffer.concat([b, Buffer.alloc(4 - rem)]);
};

// Keep mesh 0's bufferViews (0..3) and image 0's bufferView (4) untouched? Let's just append new views cleanly
// Wait: easiest & cleanest is to copy all existing bufferViews EXCEPT the ones replaced (mesh1 pos/norm/uv/idx & image1),
// or simply append the new buffers at the end of `bin` and repoint mesh1 accessors & image1 bufferView!
let newBin = pad4(bin);
const appendChunk = (chunk, target) => {
  const offset = newBin.length;
  newBin = Buffer.concat([newBin, pad4(chunk)]);
  const bvIndex = gltf.bufferViews.length;
  gltf.bufferViews.push({
    buffer: 0,
    byteOffset: offset,
    byteLength: chunk.length,
    ...(target ? { target } : {}),
  });
  return bvIndex;
};

const bvPos = appendChunk(posBuf, 34962);
const bvNorm = appendChunk(normBuf, 34962);
const bvUv = appendChunk(uvBuf, 34962);
const bvIdx = appendChunk(idxBuf, 34963);
const bvImg1 = appendChunk(cleanOutsolePng);

let minP = [1e9, 1e9, 1e9], maxP = [-1e9, -1e9, -1e9];
for (let i = 0; i < positions.length; i += 3) {
  for (let d = 0; d < 3; d += 1) {
    if (positions[i + d] < minP[d]) minP[d] = positions[i + d];
    if (positions[i + d] > maxP[d]) maxP[d] = positions[i + d];
  }
}

const p1 = gltf.meshes[1].primitives[0];
const accCount = positions.length / 3;
gltf.accessors[p1.attributes.POSITION] = {
  bufferView: bvPos,
  componentType: 5126,
  count: accCount,
  type: 'VEC3',
  min: minP,
  max: maxP,
};
gltf.accessors[p1.attributes.NORMAL] = {
  bufferView: bvNorm,
  componentType: 5126,
  count: accCount,
  type: 'VEC3',
};
gltf.accessors[p1.attributes.TEXCOORD_0] = {
  bufferView: bvUv,
  componentType: 5126,
  count: accCount,
  type: 'VEC2',
};
gltf.accessors[p1.indices] = {
  bufferView: bvIdx,
  componentType: 5123,
  count: indices.length,
  type: 'SCALAR',
};
gltf.images[1].bufferView = bvImg1;
gltf.buffers[0].byteLength = newBin.length;

const jsonStr = JSON.stringify(gltf);
const jsonPad = (4 - (Buffer.byteLength(jsonStr) % 4)) % 4;
const jsonChunk = Buffer.concat([Buffer.from(jsonStr), Buffer.alloc(jsonPad, 0x20)]);
const binPad = (4 - (newBin.length % 4)) % 4;
const binChunk = Buffer.concat([newBin, Buffer.alloc(binPad, 0)]);

const totalLen = 12 + 8 + jsonChunk.length + 8 + binChunk.length;
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546C67, 0); // glTF
header.writeUInt32LE(2, 4);
header.writeUInt32LE(totalLen, 8);

const jHdr = Buffer.alloc(8);
jHdr.writeUInt32LE(jsonChunk.length, 0);
jHdr.writeUInt32LE(0x4E4F534A, 4); // JSON

const bHdr = Buffer.alloc(8);
bHdr.writeUInt32LE(binChunk.length, 0);
bHdr.writeUInt32LE(0x004E4942, 4); // BIN

fs.writeFileSync(GLB, Buffer.concat([header, jHdr, jsonChunk, bHdr, binChunk]));
console.log('Fixed Vans outsole:', { slices: smoothed.length, verts: accCount, tris: indices.length / 3, sizeKB: Math.round(totalLen / 1024) });
