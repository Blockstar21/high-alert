import * as A from './auto.mjs';const {g,btn,run,shot,log,driveTo,walkTo,mini,act,app}=A;const stop=+process.argv[2]||99;
app.scr.play('fifth');run(2);
btn('gopatrol');run(.5);const pre=()=>{};
run(1);shot('a1');log('drive',driveTo(-2.4,-13,3).toFixed(1),g.task('p1').state,g.hits);run(.4);
btn('act');run(1);shot('a2');let c=g.task('p2');let p=c.at(g);walkTo(p.x,p.z,1.2,20,[[g.units.patrol.x-3,g.units.patrol.z+0]]);act();run(.3);
let k=0;while(c.left.length&&k++<8){const s=c.near(g);walkTo(s[0],s[1],.8);act();run(.5);if(k===2)shot('a3')}log('cones',c.state);
const t=g.task('p3');walkTo(t.x,t.z,1);act();mini('a4');log('traffic',t.state);run(1);
btn('zoom');run(1.6);shot('a5');btn('sendengine');run(1);shot('a6');let w=0;while(g.task('f1').state!=='done'&&w++<60)run(1);log('engine arrived',w,g.units.engine.out);
btn('sendmedic');btn('goengine');run(1.5);shot('a7');
let q=g.task('f2').at(g);walkTo(q.x,q.z,1.2,20);act();run(.5);let s1=0;A.fight.cb=t=>{if(!s1&&t>1.2){s1=1;shot('a8')}};log('fight',A.fight(()=>g.task('f2').nodes).toFixed(1),g.task('f2').state,g.tank|0);
const pr=g.task('f3');walkTo(pr.x,pr.z,.8,20);act();mini('b1');log(pr.state);run(.5);
const ca=g.task('f4');q=ca.at(g);walkTo(q.x,q.z,1.0,20);act();run(.5);shot('b2');walkTo(ca.to[0],ca.to[1],1.2,25);act();run(.6);shot('b3');log('carry',ca.state);
btn('swmedic');run(1.2);const tr=g.task('m2');q=tr.at(g);log(g.ctrl?.id,g.ctrl?.out);walkTo(q.x,q.z,1.4,25);act();mini('b4');run(.2);mini('b5');run(.2);mini('b6');log('treat',tr.state,g.patients[0].hp.toFixed(2));
const ld=async(id,sh)=>{const l=g.task(id);let w=0;while(!g.cot?.here&&w++<60)run(.5);log('cot here',w);let q=l.at(g);walkTo(q.x,q.z,1.5,25);act();run(.6);shot(sh);q=l.at(g);walkTo(q.x,q.z,1.9,30,[[q.x,q.z-3]]);act();run(.4);log(id,l.state)};
await ld('m3','b7');const t4=g.task('m4');q=t4.at(g);walkTo(q.x,q.z,1.4,25);act();mini('b8');run(.2);mini('b9');run(.2);mini();log(t4.state);await ld('m5','c1');
q=g.doorPos(g.units.medic);walkTo(q.x,q.z,1.2,20);act();run(1.2);shot('c2');log('to hosp',driveTo(54,-2.6,4).toFixed(1),g.task('m6').state);run(1);shot('c3');run(4);shot('c4');log(app.scr.cur,JSON.stringify(g.over),A.errs.length)
