import assert from 'node:assert/strict';
import test from 'node:test';
import {tophPalm,tophOffset} from '../src/render/toph-motion-presentation.mjs';
import {tophStealPaintTick,tophStealFront,tophDefensePalm,tophDefenseOffset} from '../src/render/toph-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'toph',name:'Toph',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'toph',src:'./public/assets/animation/toph-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'toph'};
test('Toph reduces paint gap only on the exact owned production pose',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.ok(tophPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(tophPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(tophPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(tophPalm({...p,id:'ria'},s,held),null);
 assert.equal(tophPalm(p,{...s,flip:true},held),null);
 assert.equal(tophPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(tophPalm(actor('shoot',13),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('shoot',13,f),ss=sprite('shoot',5,f),shot={mode:'shot',ownerId:null,lastTouch:'toph'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(tophOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Toph uses real incoming possession and does not paint a synthetic catch',()=>{
 const a=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(tophPalm(a,s,miss),null);
 assert.equal(tophOffset(a,s,miss,false,1,1),null);
 assert.ok(tophOffset(a,s,{mode:'pass',ownerId:null,aerialTargetId:'toph'},true,1,1));
 assert.equal(tophPalm(a,s,{mode:'pass',aerialTargetId:'toph'}),null);
 assert.ok(tophPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Toph poke never changes the native clock or the loose ball',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'toph',x:100,y:50,z:1};
 const event='Toph pokes it loose!', snap=JSON.stringify([p,ball]);
 assert.equal(tophStealPaintTick(p,ball,event),5);
 assert.ok(tophStealFront(p,ball,event,true));
 assert.equal(tophStealFront(p,ball,event,false),false);
 assert.equal(tophStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(tophStealPaintTick({...p,id:'ria'},ball,event),null);
 assert.ok(tophDefenseOffset(p,sprite('steal',3),ball,event,true,1,1));
 assert.equal(JSON.stringify([p,ball]),snap);
 assert.deepEqual(tophDefensePalm(actor('steal',5),sprite('steal',4),held),[63,43]);
});

test('Toph has no visual reach boost for a deliberate high miss',()=>{
 const p=actor('block',5);p.x=100;p.y=50;
 const s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(tophDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const deflect={mode:'loose',ownerId:null,lastTouch:'toph',x:101,y:50,z:6.6};
 const copy=JSON.stringify(deflect);
 assert.ok(tophDefenseOffset(p,s,deflect,'Toph blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(deflect),copy);
});
