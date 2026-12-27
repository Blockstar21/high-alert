// matched pictures: ba.mjs CALL outdir  (BOS=/root/before for the old build). Seeded, so both builds stand people in the same places.
let sd=12345;Math.random=()=>(sd=(sd*16807)%2147483647)/2147483647;
import fs from 'fs';const P=await import('./play.mjs');const {app,run,shot,g}=P;const [,,call,out,who='']=process.argv;const O='../'+out.replace(/^\//,'')+'/';fs.mkdirSync('/'+out.replace(/^\//,''),{recursive:true});
app.scr.play(call);run(1.4);const S=n=>shot(O+call+'_'+n);if(!who)S('map');
const C=g.cam,o=g.camera;const free=(fn,f)=>{g.camera=()=>{C.fov=f;C.clearViewOffset();fn(C);C.updateProjectionMatrix();C.updateMatrixWorld();g.world.U.uF.value.w=0;g.world.dome?.position.copy(C.position)}};
const draw=g.draw;const near=(p,n)=>{const b=p.bones.head.getWorldPosition(p.root.position.clone()),h=p.root.rotation.y;Object.assign(g.camS,{x:b.x,z:b.z,d:20});p.lod(false);
 for(const [k,a,d,up,ty,f] of [['face',.45,1.25,.06,-.02,24],['full',.55,3.6,.35,-.72,34]]){const lie=p.pose==='lie'||p.pose==='cotlie';free(c=>{if(lie){c.position.set(b.x+Math.sin(h+a+1.2)*d*.6,b.y+d*.8,b.z+Math.cos(h+a+1.2)*d*.6);c.lookAt(b.x,b.y,b.z)}else{c.position.set(b.x+Math.sin(h+a)*d,b.y+up,b.z+Math.cos(h+a)*d);c.lookAt(b.x,b.y+ty,b.z)}},f);g.draw=()=>{};if(app.fxp)app.fxp.lastY=null;S(n+'_'+k);g.draw=draw}g.camera=o};
const L=who?who.split(','):null;
for(const u of Object.values(g.units)){if(L&&!L.includes(u.id))continue;g.take(u.id);run(1);if(!u.out)g.getOut(u);run(1.4);if(!L||process.env.PLAY)S('play_'+u.branch);if(g.ctrl)g.leave(true);run(.2);near(u.lead,u.branch)}
let i=0;for(const p of g.people){if(Object.values(g.units).some(u=>u.lead===p||u.mate===p))continue;const n=(p.spec.name||'p')+i++;if(!p.root.visible||L&&!L.some(w=>n.startsWith(w)))continue;near(p,n)}
if(!L&&g.passers)for(const p of (g.passers.list||g.passers.people||[]).slice(0,2))near(p,'walk'+i++);
console.log('errs',P.errs.length,P.errs.slice(0,2));process.exit()
