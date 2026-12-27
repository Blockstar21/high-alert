import * as P from './play.mjs';import * as H from './host.mjs';const {app,run,shot,g}=P;const MODE=process.argv[2];const N=await import(H.ROOT+'/js/minis.js');
const kd=c=>H.win.dispatch('keydown',{code:c}),ku=c=>H.win.dispatch('keyup',{code:c});
const pad={connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};if(MODE==='pad')H.pads.push(pad);
const KM={act:'KeyE',main:'Space',left:'KeyA',right:'KeyD',up:'KeyW',down:'KeyS',zoom:'KeyQ',menu:'Escape',next:'Tab',gas:'KeyW',brake:'KeyS'},PM={act:0,main:7,left:14,right:15,up:12,down:13,zoom:1,menu:9,next:5,gas:7,brake:6};
const on=(n,v)=>{if(MODE==='pad'){const b=pad.buttons[PM[n]];b.pressed=!!v;b.value=v?1:0}else(v?kd:ku)(KM[n])};const hit=n=>{on(n,1);app.tick(1/30);on(n,0);app.tick(1/30)};
const st=(x,y)=>{if(MODE==='pad'){pad.axes[0]=x;pad.axes[1]=-y}else{(x<-.3?kd:ku)('KeyA');(x>.3?kd:ku)('KeyD');(y>.3?kd:ku)('KeyW');(y<-.3?kd:ku)('KeyS')}};
const log=(...a)=>console.log(MODE,...a);

const N2=await import(H.ROOT+'/js/minis2.js');app.scr.play('fifth');run(1.2);g.take('patrol');run(1);hit('act');run(1);const pl=g.units.patrol.lead;const cl=(v,a,b)=>v<a?a:v>b?b:v;
const go=(it,x,y,tol=10)=>{const dx=x-it.x,dy=y-it.y;const f=v=>Math.sign(v)*Math.max(.45,Math.min(1,Math.abs(v)/60));st(Math.abs(dx)>tol?f(dx):0,Math.abs(dy)>tol?f(-dy):0)};if(MODE!=='pad'){}
const tgt=(g,h)=>({x:h.W*.45,y:h.H*.45});const V=(x,y)=>({x,y});
const T=[['Aim',{targets:[{x:5,z:3,name:'A'},{x:-6,z:-4,name:'B'}],x0:0,z0:0,box:[-20,20,-20,20],yaw:0,sp:13,k:.07,r:2.6}],['Toss',{}],['Haul',{need:5}],['Trace',{lane:25,pts:[[0,.9],[.2,.5],[.5,.6],[.8,.2],[1,.3]]}],['Order',{seq:[3,1,4],names:['1','2','3','4','5','6'],cols:3}],['Strike',{}],['Saw',{rate:.3}],['Shock',{}],['Ladder',{want:()=>({az:.5,el:.7,ex:4}),dist(){return Math.abs(this.az-.5)*10+Math.abs(this.el-.7)*10+Math.abs(this.ex-4)},maxEx:12}],['Climb',{}],['Lower',{}],['Steer',{}],['Puff',{}],['Eyes',{}],['Balance',{}],['Scan',{marks:['ring','tri','bars','wave']}],['Wires',{order:['ring','tri'],wires:[['tri','#f00'],['cross','#ff0'],['ring','#00f']]}],['Ecg',{}],['Reel',{}],['Rub',{}],['Knock',{}],['Bolts',{}],['Follow',{target:tgt,item(){}}],['Pluck',{target:tgt,item(){}}],['Many',{need:2,targets:(g,h)=>[tgt(g,h),V(h.W*.6,h.H*.4)],item(){}}],['Slide',{line:(g,h)=>[V(h.W*.3,h.H*.5),V(h.W*.6,h.H*.45)]}],['Rover',{x:0,z:0,h:0,tx:6,tz:14,r:.8,stop:1,max:3.2,acc:3,turn:1.6}]];
for(const [nm,o] of T){let done=null;const m=new N2[nm]({title:nm,hint:'Test hint text for this step.',...o});g.startMini(m,q=>done=q,{cam:()=>({x:pl.x,y:1.1,z:pl.z,d:4,p:.4,yaw:1})});let t=0,h=0,s=0,k=0;const hold=w=>{if(w!==h){on('main',w);h=w}};while(g.mini===m&&t<60){t+=1/30;k++;const tk=()=>app.tick(1/30);if(!s&&t>1.2&&process.argv[3]){s=1;shot(MODE+nm)}const I=m.it;
if(nm==='Aim'){const q=m.targets.find(q=>!q.found)||m;st(cl(q.x-m.x,-1,1)*(Math.abs(q.x-m.x)>.8),cl(-(q.z-m.z),-1,1)*(Math.abs(q.z-m.z)>.8));tk()}
else if(nm==='Toss'){if(m.fly>0){hold(0);tk()}else{hold(1);tk();if(Math.abs(m.v-m.z)<.035){hold(0);tk()}}}
else if(nm==='Haul'){hit('act');run(.1)}else if(nm==='Trace'){tk();if(m.A&&I){const p=m.at(m.s+.04);go(I,p[0],p[1],5)}}
else if(nm==='Order'){const w=m.seq[m.i];if(m.sel!==w)hit('right');else hit('act')}else if(nm==='Strike'||nm==='Knock')hit('act');
else if(nm==='Saw'){if(m.heat<.35)hold(1);if(m.heat>.8)hold(0);tk()}else if(nm==='Shock'){if(m.ch>=1&&m.clear)hit('act');else tk()}
else if(nm==='Ladder'){tk();st(Math.abs(m.da)>.012?-Math.sign(m.da)*.6:0,Math.abs(m.de)>.012?Math.sign(m.de)*.6:0);hold(m.dx>.15);on('act',m.dx<-.15)}
else if(nm==='Climb'){hit(m.side?'right':'left')}else if(nm==='Lower'){hold(!(m.warn&&m.v>m.lim*.75));tk()}
else if(nm==='Steer'){const e=m.c(m.t+.1)-m.x;st(Math.abs(e)>.06?Math.sign(e):0,0);tk()}else if(nm==='Puff'){if(m.ph<.35&&!m.lock)hit('act');else tk()}
else if(nm==='Eyes'){if(m.ask){st(0,0);run(.4);hit('act')}else{tk();if(m.E&&m.it){const e=m.E[m.s[0]>=1?1:0];go(m.it,e[0],e[1])}}}
else if(nm==='Balance'){const c=-(m.a*2.4+m.va*1.4);st(MODE==='pad'?cl(c,-1,1):Math.abs(c)>.35?Math.sign(c):0,0);tk()}
else if(nm==='Scan'){tk();const q=m.m.find(q=>!q.f);if(q)go(m.it,m.R.x+q.x*m.R.w,m.R.y+q.y*m.R.h);else st(0,0)}
else if(nm==='Wires'){if(m.i<m.need){const w=m.wires.findIndex(w=>w[0]===m.order[m.i]);hit(m.sel!==w?'right':'act')}else tk()}
else if(nm==='Ecg'){if(m.pk.some(p=>p.big&&!p.h&&Math.abs(p.t-m.t)<.04))hit('act');else tk()}else if(nm==='Reel'){hold(m.v<m.c-.02);tk()}
else if(nm==='Rub'){st(k%8<4?1:-1,0);tk()}else if(nm==='Bolts'){hold(m.tq<.80);tk()}
else if(nm==='Follow'||nm==='Many'){tk();if(m.T)go(m.it,m.T.x,m.T.y)}
else if(nm==='Pluck'){tk();if(m.tray){if(m.b)go(m.it,m.tray.x,m.tray.y);else{const q=m.sh.find(q=>!q.out);if(q)go(m.it,q.x,q.y,5)}}}
else if(nm==='Slide'){st(1,0);tk()}
else if(nm==='Rover'){const e=((Math.atan2(m.tx-m.x,m.tz-m.z)-m.h+9.42)%6.283)-3.14,d=Math.hypot(m.tx-m.x,m.tz-m.z);st(Math.abs(e)>.12?-Math.sign(e):0,Math.abs(e)>1?0:d<1.2&&k%3?0:1);tk()}}
on('main',0);on('act',0);st(0,0);tk0();log(nm,done===null?'FAIL':'ok q '+done.toFixed(2),t.toFixed(1)+'s');if(g.mini)g.endMini(false);run(.3)}
function tk0(){app.tick(1/30)}
log('errors',P.errs.length,P.errs[0]);process.exit();
