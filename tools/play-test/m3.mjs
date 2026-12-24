import * as A from './auto.mjs';const {g,btn,run,shot,log,driveTo,walkTo,mini,act,app,stick,hold}=A;
const T=id=>g.task(id),go=(id,r=1.2)=>{const q=T(id).at(g);return walkTo(q.x,q.z,r)};const ad=(a,b)=>{let d=(b-a)%6.28318;if(d>Math.PI)d-=6.28318;if(d<-Math.PI)d+=6.28318;return d};
app.scr.play('harbor');run(1);shot('k1');btn('gopatrol');run(1.2);
{const u=g.units.patrol,v=g.data.van;let t=0,s=0,bad=0;while(T('p1').state!=='done'&&t<120){t+=1/30;const P=v.path;let d=v.d-9;const a=P.at(Math.max(0,d));const tx=a.x,tz=a.z;const e=ad(u.h,Math.atan2(tx-u.x,tz-u.z));stick(Math.max(-1,Math.min(1,-e*2.6)),0);const gap=Math.hypot(v.x-u.x,v.z-u.z);const vm=Math.abs(e)>.5?7:gap>14?17:gap<8?v.s-2:v.s+1.5;hold('gas',u.s<vm&&!v.crash);hold('brake',u.s>vm+1.5||v.crash&&u.s>.5);app.tick(1/30);if(!s&&t>7){s=1;shot('k2')}if(s===1&&v.crash){s=2;shot('k3')}}
hold('gas',0);hold('brake',0);stick(null);log('pursuit',t.toFixed(1),T('p1').state,'hits',g.hits,'mv',(T('p1').mv||0).toFixed(2))}
run(1);{const u=g.units.patrol;let w=0;while(u.s>.3&&w++<90){hold('brake',1);app.tick(1/30)}hold('brake',0);log('gap to runner',Math.hypot(g.data.van.x-u.x,g.data.van.z-u.z).toFixed(1));}
shot('k4');btn('act');run(1);
{const t=T('p2'),l=g.units.patrol.lead;let n=0,s=0;while(!g.mini&&t.state==='open'&&n<1800){n++;const a=Math.atan2(t.sus.x-l.x,t.sus.z-l.z)-(g.camT.yaw+Math.PI);stick(-Math.sin(a),Math.cos(a));app.tick(1/30);if(!s&&n===120){s=1;shot('k5')}const ac=g.acts?.[0];if(ac&&/Tackle|Cuff/.test(ac.label)){stick(null);act();run(.35);shot('k6');run(.8)}}stick(null);log('caught after',(n/30).toFixed(1),'s');mini('k7');log('p2',t.state)}
run(.5);go('p3',1.6);shot('k8');act();run(.4);log('p3',T('p3').state);
if(process.argv[2]==='1')process.exit();
btn('zoom');run(1.5);btn('sendengine');btn('sendmedic');{let w=0;while((T('f1').state!=='done'||T('m1').state!=='done')&&w++<80)run(1);log('arrived',w)}shot('l1');
btn('goengine');run(1.2);{const u=g.units.engine;for(const x of [1.6,-1.6]){const b=g.local(u,x,.9);if(A.path(b.x,b.z,1)){walkTo(b.x,b.z,1.3);break}}log(g.acts.map(a=>a.label).join());act();run(.3)}
const D=g.data.drum;walkTo(D.x-.5,D.z-5.5,1);{let s1=0;A.fight.cb=t=>{if(!s1&&t>.9){s1=1;shot('l2')}}}log('cool',A.fight(()=>[D],20).toFixed(1),T('f2').state);{let s1=0;A.fight.cb=t=>{if(!s1&&t>.9){s1=1;shot('l3')}}}log('yard',A.fight(()=>T('f3').nodes,40).toFixed(1),T('f3').state,'tank',g.tank|0);
btn('swmedic');run(1);go('m2',1.4);act();for(const n of ['n1','n2','n3','n4']){mini(n);run(.2)}log('m2',T('m2').state);{let w=0;while(!g.cot?.here&&w++<60)run(.5);go('m3',1.4);act();run(.6);shot('n5');go('m3',1.8);act();run(.5);log('m3',T('m3').state)}run(5);shot('n6');log('results',JSON.stringify(g.over),g.tasks.map(t=>t.id+t.state[0]).join(' '),A.errs.length)
