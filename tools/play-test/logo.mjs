// cuts the title art, icons and share picture from art/high-alert-logo-original.jpeg
import {createCanvas,loadImage} from '@napi-rs/canvas';import fs from 'fs';
const R=process.argv[2]||new URL('../../',import.meta.url).pathname;const im=await loadImage(R+'/art/high-alert-logo-original.jpeg');const K=2048/1932;
const cut=(x,y,s,n)=>{let w=Math.min(2048,Math.round(s*K)),cv=createCanvas(w,w),q=cv.getContext('2d');q.drawImage(im,x*K,y*K,s*K,s*K,0,0,w,w);for(;;){const m=Math.max(n,Math.ceil(w/2));const d=createCanvas(m,m),e=d.getContext('2d');e.imageSmoothingQuality='high';e.drawImage(cv,0,0,m,m);cv=d;w=m;if(m===n)return d}};
const png=(f,c)=>fs.writeFileSync(R+'/icons/'+f,c.toBuffer('image/png'));
fs.writeFileSync(R+'/icons/logo.jpg',cut(0,0,1932,1200).toBuffer('image/jpeg',80));
const I=[146,240,1640];png('apple-touch-icon.png',cut(...I,180));png('icon-192.png',cut(...I,192));png('icon-512.png',cut(...I,512));png('icon-maskable-512.png',cut(0,0,1932,512));png('favicon.png',cut(560,130,820,64));
const c=createCanvas(1200,630),g=c.getContext('2d');const s=cut(0,0,1932,24);g.imageSmoothingQuality='high';g.drawImage(s,0,4,24,16,0,0,1200,630);g.fillStyle='rgba(9,10,14,.55)';g.fillRect(0,0,1200,630);const a=cut(0,0,1932,630),x=a.getContext('2d');x.globalCompositeOperation='destination-in';const l=x.createLinearGradient(0,0,630,0);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(.1,'#000');l.addColorStop(.9,'#000');l.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=l;x.fillRect(0,0,630,630);g.drawImage(a,285,0);fs.writeFileSync(R+'/icons/share.jpg',c.toBuffer('image/jpeg',85));
