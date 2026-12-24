import * as H from './host.mjs';
// an older save with a field we no longer know and no settings block
localStorage.setItem('high-alert:save',JSON.stringify({v:1,best:{fifth:{score:71,stars:2,time:300}},xp:230,extra:{keep:1}}));
const P=await import('./play.mjs');const {app,run,shot,btn,g}=P;const s=app.save;console.log('old save read',s.best.fifth.score,s.xp,JSON.stringify(s.set),'extra kept',!!s.extra);
shot('s0');btn('calls');run(.4);shot('s1');app.scr.play('fifth');run(1);g.qs=[1];g.hits=0;g.win?.();run(6);shot('s2');const raw=JSON.parse(localStorage.getItem('high-alert:save'));console.log('after win',JSON.stringify(raw));
const {Save}=await import(H.ROOT+'/js/save.js');const n=new Save();console.log('reload',n.best.fifth.score,n.xp,n.rank().name,n.extra?'extra ok':'extra dropped');
app.scr.go('settings');run(.3);shot('s3');app.scr.go('how');run(.3);shot('s4');app.scr.go('brief',app.scr.d&&g.M||g.M);run(.3);shot('s5');console.log(P.errs.length);
