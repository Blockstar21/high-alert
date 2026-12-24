// drives the game through its real inputs (touch)
import * as P from './play.mjs';const {app,run,shot,btn,g,down,mv,up,bpos,hud}=P;const {H:_}={};const TAU=Math.PI*2;
const ad=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
export const log=(...a)=>console.log(g.clock.toFixed(1),...a);
let st=null;const SX=80,SY=()=>app.hud.H-150;export function stick(x,y){if(x===null){if(st){up(st,SX,SY());st=null}return}if(!st){st=down(SX,SY())}mv(st,SX+x*58,SY()-y*58)}
export function hold(id,on,S={}){S=hold.S??={};if(on&&!S[id]){const p=bpos(id);if(!p)return;S[id]=[down(...p),...p]}if(!on&&S[id]){up(...S[id]);S[id]=null}}
export function driveTo(tx,tz,stopR=3,route=true){const u=g.ctrl;let pts=[[tx,tz]];if(route){const G=drv.route(u.x,u.z,tx,tz);pts=drv.smoothPath([...G,[tx,tz]]).p.slice(1)}let t=0,i=0;while(t<90){t+=1/30;while(i<pts.length-1&&Math.hypot(pts[i][0]-u.x,pts[i][1]-u.z)<6)i++;const last=i>=pts.length-1;const d=Math.hypot(tx-u.x,tz-u.z);const [ax,az]=pts[i];const e=ad(u.h,Math.atan2(ax-u.x,az-u.z));stick(Math.max(-1,Math.min(1,-e*2.2)),0);const vmax=Math.abs(e)>.5?4:last?Math.max(2,d*.55):9;hold('gas',u.s<vmax&&d>stopR);hold('brake',u.s>vmax+1.5||d<=stopR&&u.s>.4);app.tick(1/30);if(d<stopR&&u.s<.9)break;if(g.data.stop?.())break}hold('gas',0);hold('brake',0);stick(null);run(.2);return t}
// finds a way round walls, cars and trees, so this also proves a spot can be reached
export function path(tx,tz,r){const u=g.ctrl,l=u.lead,S=.4,k=(i,j)=>i*4096+j,ox=Math.min(l.x,tx)-12,oz=Math.min(l.z,tz)-12,nx=Math.ceil((Math.abs(l.x-tx)+24)/S),nz=Math.ceil((Math.abs(l.z-tz)+24)/S);const ok=new Map();const free=(i,j)=>{const K=k(i,j);if(ok.has(K))return ok.get(K);const p={x:ox+i*S,z:oz+j*S},x=p.x,z=p.z;g.world.collide(p,g.cot?.pushing?.5:.34);g.pushFrom(p,g.cot?.pushing?.5:.38,u);const f=Math.hypot(p.x-x,p.z-z)<.12;ok.set(K,f);return f};const si=Math.round((l.x-ox)/S),sj=Math.round((l.z-oz)/S);const Q=[[0,si,sj]],D=new Map([[k(si,sj),0]]),F=new Map();const push=e=>{let i=Q.push(e)-1;while(i){const p=(i-1)>>1;if(Q[p][0]<=Q[i][0])break;[Q[p],Q[i]]=[Q[i],Q[p]];i=p}},pop=()=>{const t=Q[0],e=Q.pop();if(Q.length){Q[0]=e;let i=0;for(;;){let c=i*2+1;if(c>=Q.length)break;if(c+1<Q.length&&Q[c+1][0]<Q[c][0])c++;if(Q[c][0]>=Q[i][0])break;[Q[c],Q[i]]=[Q[i],Q[c]];i=c}}return t};while(Q.length){const [,i,j]=pop();const x=ox+i*S,z=oz+j*S;if(Math.hypot(x-tx,z-tz)<r){const P=[];let c=k(i,j);while(c!==undefined){P.push([ox+(c>>12)*S,oz+(c&4095)*S]);c=F.get(c)}return P.reverse()}const d=D.get(k(i,j));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const I=i+a,J=j+b;if(I<0||J<0||I>nx||J>nz||!free(I,J)||a&&b&&(!free(i+a,j)||!free(i,j+b)))continue;const nd=d+Math.hypot(a,b)*S;const K=k(I,J);if(nd<(D.get(K)??1e9)-1e-6){D.set(K,nd);F.set(K,k(i,j));push([nd+Math.hypot(ox+I*S-tx,oz+J*S-tz),I,J])}}}return null}
export function walkTo(tx,tz,r=.6,max=30){const u=g.ctrl;const P=path(tx,tz,Math.max(.45,r*.8));if(!P){log('NO PATH',tx.toFixed(1),tz.toFixed(1),'from',u.lead.x.toFixed(1),u.lead.z.toFixed(1));return false}let i=0,t=0;while(t<max){t+=1/30;const l=u.lead;if(Math.hypot(tx-l.x,tz-l.z)<r)break;while(i<P.length-1&&Math.hypot(P[i][0]-l.x,P[i][1]-l.z)<.55)i++;const [x,z]=P[i];const d=Math.hypot(x-l.x,z-l.z);const a=Math.atan2(x-l.x,z-l.z)-(g.camT.yaw+Math.PI);const k=i>=P.length-1&&d<1.2?.6:.8;if(d<.12&&i>=P.length-1)break;stick(-Math.sin(a)*k,Math.cos(a)*k);app.tick(1/30);if(!g.ctrl){stick(null);return false}}stick(null);run(.25);if(t>=max){log('WALK STUCK',tx.toFixed(1),tz.toFixed(1),'at',u.lead.x.toFixed(1),u.lead.z.toFixed(1));return false}return true}
export function mini(shotName){const m=g.mini;if(!m){log('no mini');return false}const n=m.constructor.name;const {W,H}=app.hud;let id=null,t=0,did=false;const cx=W/2,cy=H*.6;while(g.mini===m&&t<60){t+=1/30;if(shotName&&!did&&t>1.6){did=true;shot(shotName)}if(n==='Beat'){if(Math.abs(m.next-m.t)<.04){P.tap(cx,cy)}else app.tick(1/30)}else if(n==='Hold'){const want=m.v<(m.lo+m.hi)/2;if(want&&!id)id=down(cx,cy);if(!want&&id){up(id,cx,cy);id=null}app.tick(1/30)}else if(n==='Wind'){const a=t*7;const c=app.hud.port?[W/2,H*.73]:[W*.79,H*.56];const x=c[0]+Math.cos(a)*70,y=c[1]+Math.sin(a)*70;if(!id)id=down(x,y);mv(id,x,y);app.tick(1/30)}else if(n==='Swing'){if(Math.abs(m.v-m.z)<.05){P.tap(cx,cy);run(.3)}else app.tick(1/30)}else if(n==='Place'){if(m.T){if(!id)id=down(m.it.x,m.it.y+34);mv(id,m.T.x,m.T.y+34)}app.tick(1/30)}else if(n==='Breathe'){const inn=m.ph<m.inT-.03||m.ph>m.inT+m.outT-.03;if(inn&&!id)id=down(cx,cy);if(!inn&&id){up(id,cx,cy);id=null}app.tick(1/30)}else if(n==='Alternate'){P.tap(m.side?W*.8:W*.2,cy);run(.1)}else if(n==='Direct'){if(m.car?.ready&&m.t>(m.lock||0)){const s=m.car.sig;const i=down(cx,cy);mv(i,cx+s*50,cy);app.tick(1/30);mv(i,cx+s*110,cy);app.tick(1/30);up(i,cx+s*110,cy);run(.1)}else app.tick(1/30)}else if(n==='Talk'){if(!m.wait){btn('say0')}else app.tick(1/30)}else app.tick(1/30)}if(id)up(id,cx,cy);log('mini',n,'q',m.q.toFixed(2),'t',t.toFixed(1),g.mini===m?'TIMEOUT':'');return g.mini!==m}

// ---- the newer hands-on moments, by touch
const cl=(v,a,b)=>v<a?a:v>b?b:v;
export const way={};
export function mini2(shotName,at=1.4){const m=g.mini;if(!m)return false;const n=m.constructor.name;if(['Beat','Hold','Wind','Swing','Place','Breathe','Alternate','Direct','Talk','Press'].includes(n))return mini(shotName);const {W,H}=app.hud;let id=null,t=0,did=false,k=0;const cx=W/2,cy=H*.6;const tk=()=>app.tick(1/30);const to=(x,y)=>{if(!id)id=down(x,y);else mv(id,x,y)};const off=()=>{if(id){up(id,cx,cy);id=null}};let wi=0;
while(g.mini===m&&t<90){t+=1/30;k++;if(shotName&&!did&&(t>at||m.p>.45)){did=true;shot(shotName)}
if(n==='Aim'){const q=m.targets.filter(q=>!q.found)[0]||m;const ex=q.x-m.x,ez=q.z-m.z,c=Math.cos(m.yaw),s=Math.sin(m.yaw);const dx=(ex*c-ez*s)/m.k,dy=(ex*s+ez*c)/(m.k*1.3);if(!id){id=down(cx,cy);id.x}m._x??=cx;m._y??=cy;if(Math.abs(m._x-cx)>130||Math.abs(m._y-cy)>130){off();m._x=cx;m._y=cy;tk();continue}m._x+=cl(dx,-9,9);m._y+=cl(dy,-9,9);to(m._x,m._y);tk()}
else if(n==='Toss'){if(m.fly>0){off();tk();continue}if(!id)id=down(cx,cy);tk();if(Math.abs(m.v-m.z)<.035){off();tk()}}
else if(n==='Haul'){id=down(cx,H*.45);for(let i=1;i<6;i++){mv(id,cx,H*.45+i*30);tk()}off();tk();t+=.2}
else if(n==='Trace'){tk();if(m.A){const p=m.at(m.s+.05);to(p[0],p[1]+40)}}
else if(n==='Order'){if(m.show<1||k>30)btn('or'+m.seq[m.i]);tk()}
else if(n==='Strike'){const i=down(cx-90,cy);for(let q=1;q<5;q++){mv(i,cx-90+q*50,cy);tk()}up(i,cx,cy);tk()}
else if(n==='Saw'){if(m.heat<.35&&!id)id=down(cx,cy);if(m.heat>.8)off();tk()}
else if(n==='Shock'){tk();if(m.ch>=1&&m.clear)P.tap(cx,cy)}
else if(n==='Ladder'){tk();if(m.da===undefined)continue;const X=W*.3,Y=H*.5;if(!id)id=down(X,Y);mv(id,X+cl(-m.da*9,-1,1)*60,Y-cl(m.de*9,-1,1)*60);hold('lout',m.dx>.15);hold('lin',m.dx<-.15);if(g.mini!==m){hold('lout',0);hold('lin',0)}}
else if(n==='Climb'){P.tap(m.side?W*.8:W*.2,cy);run(.1);t+=.15}
else if(n==='Lower'){const brake=m.warn&&m.v>m.lim*.75;if(brake)off();else if(!id)id=down(cx,cy);tk()}
else if(n==='Steer'){const w=Math.min(W*.34,170);const c0=app.hud.port?W/2:W*.79;to(c0+m.c(m.t+.08)*w,H*.7);tk()}
else if(n==='Puff'){tk();if(m.ph<.35&&!m.lock)P.tap(cx,cy)}
else if(n==='Eyes'){if(m.ask){off();run(.1);if(shotName)shot(shotName+'b');btn('ey0')}else{tk();const e=m.E[m.s?.[0]>=1?1:0];to(e[0],e[1]+30)}}
else if(n==='Balance'){if(!id)id=down(cx,cy);mv(id,cx+cl(-(m.a*2.4+m.va*1.4),-1,1)*70,cy);tk()}
else if(n==='Scan'){tk();const q=m.m.find(q=>!q.f);if(q)to(m.R.x+q.x*m.R.w,m.R.y+q.y*m.R.h+20)}
else if(n==='Wires'){if(m.i<m.need)btn('wr'+m.wires.findIndex(w=>w[0]===m.order[m.i]));tk();t+=.1;run(.2)}
else if(n==='Ecg'){tk();if(m.pk.some(p=>p.big&&!p.h&&Math.abs(p.t-m.t)<.03))P.tap(cx,cy)}
else if(n==='Reel'){const w=m.v<m.c-.02;if(w&&!id)id=down(cx,cy);if(!w)off();tk()}
else if(n==='Rub'){to(cx+Math.sin(t*12)*80,H*.73);tk()}
else if(n==='Knock'){P.tap(cx,cy)}
else if(n==='Bolts'){const h=app.hud;const x=h.port?W/2:W*.79,y=h.port?H*.73:H*.63,r=h.port?Math.min(W*.30,H*.15):Math.min(H*.235,W*.15);const a=m.ord[m.n]/6*TAU-Math.PI/2;if(m.tq<.80)to(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72);else off();tk()}
else if(n==='Follow'){tk();if(m.T)to(m.T.x,m.T.y+44)}
else if(n==='Pluck'){tk();if(!m.tray)continue;if(!m.b){const q=m.sh.find(q=>!q.out);if(q)to(q.x,q.y+36)}else to(m.tray.x,m.tray.y+36)}
else if(n==='Many'){tk();if(m.T)to(m.T.x,m.T.y+34)}
else if(n==='Slide'){tk();if(m.L){const [a,b]=m.L;const q=Math.min(1,m.n+.10);const L=Math.hypot(b.x-a.x,b.y-a.y);m._p=(m._p??0)+.011;to(a.x+(b.x-a.x)*m._p,a.y+(b.y-a.y)*m._p);if(m._p>1.02){off();m._p=m.n}}}
else if(n==='Rover'){const L=[...(way.pts||[]),[m.tx,m.tz]];while(wi<L.length-1&&Math.hypot(L[wi][0]-m.x,L[wi][1]-m.z)<(m.boat?3:1.1))wi++;const e=ad(m.h,Math.atan2(L[wi][0]-m.x,L[wi][1]-m.z)),d=Math.hypot(m.tx-m.x,m.tz-m.z);const sp=Math.abs(e)>1?.35:wi===L.length-1?cl(d/(m.boat?9:3),.25,1):1;const y0=H*.6;if(!id)id=down(cx,y0);mv(id,cx+cl(-e*1.8,-1,1)*62,y0-sp*62);tk()}
else {log('no driver for',n);tk()}}
off();hold('lout',0);hold('lin',0);log('  mini',n,'q',m.q.toFixed(2),'t',t.toFixed(1),g.mini===m?'TIMEOUT':'');return g.mini!==m}
export const drv=await import(P.h.ROOT+'/js/game.js');
export function act(){const a=g.acts?.[0];if(!a){log('NO ACT');return false}log('act:',a.label);btn('act');return true}
export function fight(nodes,max=60){let t=0;const u=g.ctrl;while(t<max){t+=1/30;const L=nodes().filter(f=>f.heat>.02);if(!L.length)break;L.sort((a,b)=>Math.hypot(a.x-u.lead.x,a.z-u.lead.z)-Math.hypot(b.x-u.lead.x,b.z-u.lead.z));const f=L[0];const want=Math.atan2(f.x-u.lead.x,f.z-u.lead.z)+Math.PI;g.camT.yaw+=ad(g.camT.yaw,want)*.2;const d=Math.hypot(f.x-u.lead.x,f.z-u.lead.z);if(d>6)stick(0,1);else if(d<2.6)stick(0,-1);else stick(null);hold('main',1);app.tick(1/30);fight.cb?.(t)}hold('main',0);stick(null);run(.3);return t}
export * from './play.mjs';
