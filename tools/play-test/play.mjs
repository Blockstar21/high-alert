// scripted play host: import {app, run, shot, tap, press, ...}
import * as H from './host.mjs'; globalThis.__noRaf=1; globalThis.__wrapCanvas=c=>c._c; globalThis.getComputedStyle=()=>({getPropertyValue:()=>'0'});
export const h=H; const [w,hh]=(process.env.SIZE||'390x844').split('x').map(Number); H.setSize(w,hh);
const orig=console.warn; const err=[]; console.error=(...a)=>{err.push(a.join(' ').slice(0,300));orig(...a)};
const M=await import(H.ROOT+'/js/main.js'); const t0=Date.now(); await M.boot(); export const app=M.app; console.log('boot',Date.now()-t0,'ms');
export const realRender=app.r.render.bind(app.r);const real=realRender; app.r.render=()=>{};
if(process.env.GFX){app.save.set.gfx=process.env.GFX;app.scr.apply()}
export const hud=H.els.hud; let clock=performance.now();
export function run(s,dt=1/30,cb){const n=Math.round(s/dt);for(let i=0;i<n;i++){cb?.(i*dt);app.tick(dt)}}
export function shot(n){app.tick(1/60);if(app.fxp)app.fxp.lastY=null;app.r.render=real;app.r.info.reset();app.tick(1/60);console.log('shot',n,app.r.info.render.calls,app.r.info.render.triangles);H.shot('/tmp/'+n+'.jpg');app.r.render=()=>{}}
let pid=1; const ev=(id,x,y,t='touch')=>({pointerId:id,clientX:x,clientY:y,pointerType:t,button:0,target:hud});
export const down=(x,y,id=pid++)=>{hud.dispatch('pointerdown',ev(id,x,y));return id}; export const mv=(id,x,y)=>H.win.dispatch('pointermove',ev(id,x,y)); export const up=(id,x,y)=>H.win.dispatch('pointerup',ev(id,x,y));
export function tap(x,y){const i=down(x,y);app.tick(1/30);up(i,x,y);app.tick(1/30)}
export function btn(id){const b=app.hud.b.find(b=>b.id===id);if(!b){console.log('NO BUTTON',id,'have',app.hud.b.map(b=>b.id).join(','));return false}const x=b.r?b.cx:b.x+b.w/2,y=b.r?b.cy:b.y+b.h/2;tap(x,y);return true}
export const bpos=id=>{const b=app.hud.b.find(b=>b.id===id);return b&&[b.r?b.cx:b.x+b.w/2,b.r?b.cy:b.y+b.h/2]};
export const g=app.game;
export const errs=err;
