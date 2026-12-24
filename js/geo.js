// Geometry helpers: rounded parts, tubes, lathes, merging. Everything here has soft edges on purpose.
import * as T from '../lib/three.module.min.js';
export const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t * t * (3 - 2 * t), damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d };
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
// rounded box: subdivided cube pushed onto a rounded shape
export function rbox(w, h, d, r = .03, seg = 2) {
  if (seg === 1 && Math.min(w, h, d) < .2 || seg === 0) return new T.BoxGeometry(w, h, d); // slats and trims a few centimetres thick
  r = Math.min(r, w / 2, h / 2, d / 2); const g = new T.BoxGeometry(1, 1, 1, seg * 2 + 1, seg * 2 + 1, seg * 2 + 1), p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3(), c = new T.Vector3(), N = seg * 2 + 1;
  const map = (t, half) => { const i = Math.round((t + .5) * N); const inner = half - r; if (i <= seg) return [-inner, -Math.cos((i / seg) * Math.PI / 2)]; return [inner, Math.cos(((N - i) / seg) * Math.PI / 2)] };
  for (let i = 0; i < p.count; i++) { const [ax, ox] = map(p.getX(i), w / 2), [ay, oy] = map(p.getY(i), h / 2), [az, oz] = map(p.getZ(i), d / 2); v.set(ox, oy, oz); if (v.lengthSq() < 1e-6) v.set(n.getX(i), n.getY(i), n.getZ(i)); 
    const fx = Math.abs(n.getX(i)), fy = Math.abs(n.getY(i)), fz = Math.abs(n.getZ(i)); c.set(fx > .5 ? Math.sign(n.getX(i)) : ox * .999, fy > .5 ? Math.sign(n.getY(i)) : oy * .999, fz > .5 ? Math.sign(n.getZ(i)) : oz * .999); c.normalize(); p.setXYZ(i, ax + c.x * r, ay + c.y * r, az + c.z * r); n.setXYZ(i, c.x, c.y, c.z) } return g }
export const cyl = (r0, r1, h, s = 16, open = false) => new T.CylinderGeometry(r0, r1, h, s, 1, open);
export const lathe = (pts, s = 24) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), s);
export function tube(pts, r, s = 8, n = 0, closed = false) { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), closed, 'catmullrom', .35); return new T.TubeGeometry(c, n || pts.length * 6, r, s, closed) }
export const at = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => { const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), typeof s === 'number' ? new T.Vector3(s, s, s) : new T.Vector3(...s)); g.applyMatrix4(m); return g };
const _c = new T.Color();
export function tint(g, col) { _c.set(col); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g }
export function merge(list, keep = ['position', 'normal', 'uv', 'color']) {
  let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count } const out = new T.BufferGeometry(); const names = keep.filter(k => list.some(g => g.attributes[k]));
  for (const k of names) { const src = list.find(g => g.attributes[k]).attributes[k], sz = src.itemSize; const Arr = src.array.constructor, arr = new Arr(nv * sz); let o = 0; for (const g of list) { const a = g.attributes[k], c = g.attributes.position.count; if (a) { if (a.isInterleavedBufferAttribute) throw 1; arr.set(a.array.subarray(0, c * sz), o * sz) } else if (k === 'color') arr.fill(1, o * sz, (o + c) * sz); o += c } out.setAttribute(k, new T.BufferAttribute(arr, sz, src.normalized)) }
  const ix = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, b = 0; for (const g of list) { const c = g.attributes.position.count; if (g.index) { for (let i = 0; i < g.index.count; i++)ix[o++] = g.index.array[i] + b } else for (let i = 0; i < c; i++)ix[o++] = i + b; b += c } out.setIndex(new T.BufferAttribute(ix, 1)); return out }
export class Batch { constructor() { this.l = [] } add(g, col) { if (col !== undefined) tint(g, col); this.l.push(g); return this } get any() { return this.l.length > 0 } mesh(mat, cast = true, recv = true) { const m = new T.Mesh(merge(this.l), mat); m.castShadow = cast; m.receiveShadow = recv; return m } }
export { T };
