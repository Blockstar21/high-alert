// Small signed-distance modelling kit + surface nets mesher (used offline by bake.mjs)
import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready;
export const V = (x, y, z) => [x, y, z];
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) };
export const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25 };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const ell = (cx, cy, cz, rx, ry, rz) => (x, y, z) => { x -= cx; y -= cy; z -= cz; const k0 = Math.hypot(x / rx, y / ry, z / rz), k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz)); return k1 < 1e-9 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1 };
export const sph = (cx, cy, cz, r) => (x, y, z) => Math.hypot(x - cx, y - cy, z - cz) - r;
export const cap = (a, b, ra, rb = ra) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz || 1e-9; return (x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; const t = clamp((x * dx + y * dy + z * dz) / L, 0, 1); return Math.hypot(x - dx * t, y - dy * t, z - dz * t) - mix(ra, rb, t) } };
export const rbox = (cx, cy, cz, hx, hy, hz, r) => (x, y, z) => { const qx = Math.abs(x - cx) - hx + r, qy = Math.abs(y - cy) - hy + r, qz = Math.abs(z - cz) - hz + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r };
export const cylX = (cx, cy, cz, r, h, e = .01) => (x, y, z) => { const a = Math.hypot(y - cy, z - cz) - r + e, b = Math.abs(x - cx) - h + e; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - e };
export const cylY = (cx, cy, cz, r, h, e = .01) => (x, y, z) => { const a = Math.hypot(x - cx, z - cz) - r + e, b = Math.abs(y - cy) - h + e; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - e };
export const poly = pts => (px, py) => { let d = 1e9, s = 1; const n = pts.length; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j]; const ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay; const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); const qx = wx - ex * t, qy = wy - ey * t; d = Math.min(d, qx * qx + qy * qy); const c1 = py >= ay, c2 = py < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s } return s * Math.sqrt(d) };
export const table = (rows) => y => { if (y <= rows[0][0]) return rows[0]; for (let i = 1; i < rows.length; i++)if (y <= rows[i][0]) { const a = rows[i - 1], b = rows[i]; let t = (y - a[0]) / (b[0] - a[0]); return a.map((v, k) => { const p = rows[i - 2]?.[k] ?? a[k], n = rows[i + 1]?.[k] ?? b[k]; const m0 = (b[k] - p) / 2, m1 = (n - a[k]) / 2, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * b[k] + (t3 - t2) * m1 }) } return rows.at(-1) };
const h3 = (i, j, k) => { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296 };
export const noise = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w); let r = 0; for (let a = 0; a < 2; a++)for (let b = 0; b < 2; b++)for (let c = 0; c < 2; c++)r += h3(i + a, j + b, k + c) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w); return r * 2 - 1 };

export function mesh(f, lo, hi, res, { tris, err = .02, B = 6 } = {}) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / res) + 1), [nx, ny, nz] = n;
  const val = new Float32Array(nx * ny * nz).fill(1), id = (i, j, k) => i + nx * (j + ny * k);
  const bd = Math.hypot(1, 1, 1) * B * res * .5;
  for (let bk = 0; bk < nz; bk += B)for (let bj = 0; bj < ny; bj += B)for (let bi = 0; bi < nx; bi += B) {
    const c = f(lo[0] + (bi + B / 2) * res, lo[1] + (bj + B / 2) * res, lo[2] + (bk + B / 2) * res);
    const skip = Math.abs(c) > bd * 1.9 + res * 2;
    for (let k = bk; k < Math.min(nz, bk + B); k++)for (let j = bj; j < Math.min(ny, bj + B); j++)for (let i = bi; i < Math.min(nx, bi + B); i++)val[id(i, j, k)] = skip ? c : f(lo[0] + i * res, lo[1] + j * res, lo[2] + k * res);
  }
  const vi = new Int32Array(nx * ny * nz).fill(-1), P = [];
  for (let k = 0; k < nz - 1; k++)for (let j = 0; j < ny - 1; j++)for (let i = 0; i < nx - 1; i++) {
    let m = 0; const c = []; for (let q = 0; q < 8; q++) { const v = val[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; c.push(v); if (v < 0) m |= 1 << q }
    if (m === 0 || m === 255) continue; let sx = 0, sy = 0, sz = 0, cn = 0;
    for (let a = 0; a < 8; a++)for (const b of [1, 2, 4]) { if (a & b) continue; const o = a | b; if ((c[a] < 0) === (c[o] < 0)) continue; const t = c[a] / (c[a] - c[o]); sx += (a & 1) + (b === 1 ? t : 0); sy += (a >> 1 & 1) + (b === 2 ? t : 0); sz += (a >> 2) + (b === 4 ? t : 0); cn++ }
    vi[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + sx / cn) * res, lo[1] + (j + sy / cn) * res, lo[2] + (k + sz / cn) * res);
  }
  const I = []; const q = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c) };
  for (let k = 1; k < nz - 1; k++)for (let j = 1; j < ny - 1; j++)for (let i = 1; i < nx - 1; i++) {
    const v = val[id(i, j, k)] < 0;
    if (v !== val[id(i + 1, j, k)] < 0) q(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], v);
    if (v !== val[id(i, j + 1, k)] < 0) q(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], v);
    if (v !== val[id(i, j, k + 1)] < 0) q(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], v);
  }
  let pos = new Float32Array(P), idx = new Uint32Array(I);
  const e = res * .35, grad = (x, y, z) => { const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l, l / (2 * e)] };
  for (let it = 0; it < 2; it++)for (let i = 0; i < pos.length; i += 3) { const g = grad(pos[i], pos[i + 1], pos[i + 2]), d = clamp(f(pos[i], pos[i + 1], pos[i + 2]) / Math.max(g[3], .3), -res * .5, res * .5); pos[i] -= g[0] * d; pos[i + 1] -= g[1] * d; pos[i + 2] -= g[2] * d }
  const full = idx.length / 3; if (tris && idx.length / 3 > tris) idx = MeshoptSimplifier.simplify(idx, pos, 3, tris * 3, err, [])[0];
  const map = new Map(), op = [], on = [], oi = []; for (const v of idx) { let m = map.get(v); if (m === undefined) { m = op.length / 3; map.set(v, m); const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2]; op.push(x, y, z); const g = grad(x, y, z); on.push(g[0], g[1], g[2]) } oi.push(m) }
  let sg = 0; for (let t = 0; t < oi.length; t += 3) { const [a, b, c] = [oi[t] * 3, oi[t + 1] * 3, oi[t + 2] * 3], ux = op[b] - op[a], uy = op[b + 1] - op[a + 1], uz = op[b + 2] - op[a + 2], vx = op[c] - op[a], vy = op[c + 1] - op[a + 1], vz = op[c + 2] - op[a + 2]; sg += (uy * vz - uz * vy) * on[a] + (uz * vx - ux * vz) * on[a + 1] + (ux * vy - uy * vx) * on[a + 2] }
  if (sg < 0) for (let t = 0; t < oi.length; t += 3) { const q = oi[t + 1]; oi[t + 1] = oi[t + 2]; oi[t + 2] = q }
  return { pos: op, nrm: on, idx: oi, full };
}
