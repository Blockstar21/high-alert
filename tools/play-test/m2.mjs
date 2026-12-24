import * as A from './auto.mjs';const {g,btn,run,shot,log,driveTo,walkTo,mini,act,app}=A;
const T=id=>g.task(id),go=(id,r=1.2)=>{const q=T(id).at(g);return walkTo(q.x,q.z,r)};
app.scr.play('mercer');run(2);shot('d1');
btn('sendpatrol');btn('goengine');run(1.2);log('drive',driveTo(-40,-72.3,3).toFixed(1),T('f1').state,g.hits);shot('d2');run(.4);btn('act');run(1);
go('f0');act();mini('d3');log('hyd',T('f0').state,g.hydOn);
{const p=T('f2');walkTo(p.x,p.z,1);act();mini('d4');log(T('f2').state)}
{const u=g.units.engine;const q=g.local(u,1.6,.9),q2=g.local(u,-1.6,.9);const d=v=>Math.hypot(v.x-u.lead.x,v.z-u.lead.z);const b=d(q)<d(q2)?q:q2;walkTo(b.x,b.z,1.3);log(g.acts.map(a=>a.label).join());act();run(.4)}
walkTo(-38,-81.5,.6);run(.6);shot('d5');
for(const [nm,n,x,z] of [['hall',[0],-38,-82],['living',[1,2],-39.6,-84],['kit',[3,4],-36.6,-84]]){walkTo(x,z,.7);let s1=0;const N=T('f3').nodes;const L=n.map(i=>N.find(f=>f.name===['Hall fire','Sofa fire','Rug fire','Stove fire','Table fire'][i]));A.fight.cb=t=>{if(!s1&&t>.8){s1=1;shot('e'+n[0])}};log(nm,A.fight(()=>L,25).toFixed(1),L.map(f=>f.heat.toFixed(2)).join())}
log('f3',T('f3').state);if(g.hoseL?.held){const a=g.acts.find(a=>a.label==='Drop hose');log('drop?',!!a)}
for(const [a,b,sh] of [['f4','f5','h1'],['f6','f7','h3']]){const p=T(a);walkTo(p.x,p.z,1);act();mini(sh);log(a,T(a).state);go(b);act();run(.5);shot(sh+'b');const to=T(b).to;walkTo(to[0],to[1],1.1,40);act();run(.6);log(b,T(b).state)}
shot('h5');btn('zoom');run(1.5);btn('sendmedic');run(12);shot('h6');log('medic',T('m1').state,'p1',T('p1').state);
btn('gomedic');run(1.2);
go('m3',1.4);act();mini('i1');run(.2);mini('i2');run(.2);mini('i3');log('m3',T('m3').state,g.patients.map(p=>p.name+p.hp.toFixed(2)).join());
go('m2',1.4);act();mini('i4');run(.2);mini('i5');log('m2',T('m2').state);
{let w=0;while(!g.cot?.here&&w++<60)run(.5);go('m4',1.4);act();run(.6);go('m4',1.8);act();run(.5);log('m4',T('m4').state)}
btn('swpatrol');run(1.2);log(g.ctrl?.id,g.ctrl?.out);if(!g.ctrl.out){btn('act');run(1)}
go('p2',1.5);shot('j1');act();mini('j2');log('p2',T('p2').state);
{const t=T('p3');let k=0;while(t.state!=='done'&&k++<10){const q=t.at(g);if(!q)break;walkTo(q.x,q.z,1.5);if(k==1)shot('j3');act();run(1.2)}log('p3',t.state)}
run(5);shot('j4');log('results',JSON.stringify(g.over),g.tasks.map(t=>t.id+t.state[0]).join(' '),A.errs.length)
