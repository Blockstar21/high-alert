// Node host: renders the game with ANGLE/SwiftShader through headless-gl, 2D through napi canvas.
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
import fs from 'fs'; import path from 'path';
const createGL = require('gl'); const nc = require('@napi-rs/canvas');
export const ROOT = new URL('../../', import.meta.url).pathname.replace(/\/$/, '');
for (const [f, n] of [['barlow-condensed-latin-600-normal', 'Barlow Condensed'], ['barlow-condensed-latin-700-normal', 'Barlow Condensed'], ['barlow-latin-500-normal', 'Barlow'], ['barlow-latin-600-normal', 'Barlow']])
  nc.GlobalFonts.registerFromPath(`${ROOT}/fonts/${f}.woff2`, n);
export let W = 390, H = 844; 
const listeners = {}; const mk = () => ({ L: {}, addEventListener(t, f) { (this.L[t] ??= []).push(f) }, removeEventListener(t,f) { if(this.L[t]) this.L[t]=this.L[t].filter(x=>x!==f) }, dispatch(t, e = {}) { e.preventDefault ??= () => {}; e.stopPropagation ??= () => {}; e.type = t; (this.L[t] || []).slice().forEach(f => f(e)) } });
export const win = mk(), doc = mk();
let glc = null;
function fakeCanvas() {
  let c = null, g = null; const o = mk();
  let w = 300, h = 150;
  const self = Object.assign(o, { style: {}, nodeName: 'CANVAS', id: '', setAttribute() {}, classList: { add() {}, remove() {}, toggle() {} },
    getContext(t, a) { if (t === '2d') { c ??= nc.createCanvas(w, h); const x = c.getContext('2d'); return x; }
      if (!g) { g = createGL(w, h, { antialias: true, preserveDrawingBuffer: true, ...a, }, { contextType: t }); self._gl = g; glc = self; g.canvas ?? (g.canvas = self); } return g; },
    getBoundingClientRect() { return { left: 0, top: 0, width: W, height: H, right: W, bottom: H } }, setPointerCapture() {}, releasePointerCapture() {}, focus() {}, remove() {}, append() {}, appendChild() {},
  });
  Object.defineProperty(self, '_c', { get: () => c });
  Object.defineProperty(self, 'width', { get: () => w, set: v => { w = v | 0; if (c) c.width = w; if (g) g.getExtension('STACKGL_resize_drawingbuffer')?.resize(w, h) } });
  Object.defineProperty(self, 'height', { get: () => h, set: v => { h = v | 0; if (c) c.height = h; if (g) g.getExtension('STACKGL_resize_drawingbuffer')?.resize(w, h) } });
  Object.defineProperty(self, 'clientWidth', { get: () => W }); Object.defineProperty(self, 'clientHeight', { get: () => H });
  return self;
}
export const els = {};
doc.createElement = doc.createElementNS = t => t === 'canvas' || t.endsWith?.('canvas') ? fakeCanvas() : Object.assign(mk(), { style: {}, setAttribute() {}, appendChild() {}, append() {}, remove() {}, classList: { add() {}, remove() {}, toggle() {} } });
doc.getElementById = id => els[id] ??= (id === 'view' || id === 'hud' ? fakeCanvas() : Object.assign(mk(), { style: {}, textContent: '', classList: { add() {}, remove() {}, toggle() {} }, appendChild() {}, remove() {} }));
doc.querySelector = () => null; doc.head = doc.body = Object.assign(mk(), { appendChild() {}, append() {}, style: {} }); doc.documentElement = { style: {}, dataset: {} }; doc.hidden = false; doc.fonts = { load: async () => [], ready: Promise.resolve() };
Object.assign(win, { devicePixelRatio: 1, document: doc, location: { pathname: '/', search: '', hash: '', href: 'http://x/' }, matchMedia: () => ({ matches: false, addEventListener() {} }), get innerWidth() { return W }, get innerHeight() { return H } });
const store = {}; export const LS = store;
const g = globalThis; const def = (k, v) => Object.defineProperty(g, k, { value: v, configurable: true, writable: true });
def('window', win); def('self', win); win.top = win; win.self = win; win.parent = win; def('document', doc); def('navigator', { userAgent: 'node', maxTouchPoints: 5, getGamepads: () => pads, platform: 'x' }); def('location', win.location);
export const pads = [];
def('localStorage', { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v) }, removeItem: k => { delete store[k] } });
win.localStorage = localStorage; def('devicePixelRatio', 1); def('innerWidth', W); def('innerHeight', H); def('addEventListener', win.addEventListener.bind(win)); def('matchMedia', win.matchMedia);
let raf = []; def('requestAnimationFrame', f => { raf.push(f); return raf.length }); def('cancelAnimationFrame', () => {}); win.requestAnimationFrame = requestAnimationFrame;
def('ImageData', nc.ImageData); def('Path2D', nc.Path2D); def('HTMLCanvasElement', class {}); def('OffscreenCanvas', undefined);
def('Image', class { set src(u) { nc.loadImage(path.resolve(ROOT, u)).then(i => { this.i = i; this.width = i.width; this.height = i.height; this.onload?.() }) } }); globalThis.__wrapImage = m => m.i;
def('fetch', async u => { const p = path.resolve(ROOT, String(u).replace(/^.*?boots-on-scene\//, '').replace(/^\.\//, '')); const b = fs.readFileSync(p); return { ok: true, headers: { get: () => null }, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), json: async () => JSON.parse(b), text: async () => String(b) } });
export function setSize(w, h) { W = w; H = h; def('innerWidth', W); def('innerHeight', H); win.dispatch('resize'); }
export function pump() { const r = raf; raf = []; const t = performance.now(); r.forEach(f => f(t)); }
export function shot(file, view = els.view, hud = els.hud) {
  const gl = view._gl, w = view.width, h = view.height, px = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const o = new Uint8ClampedArray(w * h * 4); for (let y = 0; y < h; y++) o.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); for (let i = 3; i < o.length; i += 4) o[i] = 255;
  const c = nc.createCanvas(w, h), x = c.getContext('2d'); x.putImageData(new nc.ImageData(o, w, h), 0, 0); if (hud?._c) x.drawImage(hud._c, 0, 0, w, h); fs.writeFileSync(file, c.toBuffer('image/jpeg', 88));
}
export { nc, fs };
