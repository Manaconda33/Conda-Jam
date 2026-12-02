import assert from 'node:assert/strict';
import test from 'node:test';
import {sugaPalm,sugaOffset} from '../src/render/suga-motion-presentation.mjs';
import {sugaStealPaintTick,sugaStealFront,sugaDefensePalm,sugaDefenseOffset} from '../src/render/suga-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'suga',name:'Suga',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'suga',src:'./public/assets/animation/suga-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'suga'};
test('Suga paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('layup',9),s=sprite('layup',4);
 assert.ok(sugaPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(sugaPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(sugaPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(sugaPalm({...p,id:'toph'},s,held),null);
 assert.equal(sugaPalm(p,{...s,flip:true},held),null);
 assert.equal(sugaPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(sugaPalm(actor('layup',10),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('layup',10,f),ss=sprite('layup',5,f),shot={mode:'shot',ownerId:null,lastTouch:'suga'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(sugaOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Suga uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(sugaPalm(p,s,miss),null);
 assert.equal(sugaOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'suga'};
 assert.ok(sugaOffset(p,s,lob,true,1,1));
 assert.equal(sugaPalm(p,s,lob),null);
 assert.ok(sugaPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Suga poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'suga',x:100,y:50,z:1};
 const ev='Suga pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(sugaStealPaintTick(p,ball,ev),5);
 assert.ok(sugaStealFront(p,ball,ev,true));
 assert.equal(sugaStealFront(p,ball,ev,false),false);
 assert.equal(sugaStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(sugaStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(sugaDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.ok(sugaDefensePalm(actor('steal',5),sprite('steal',4),held)?.every(Number.isFinite));
});
test('Suga does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(sugaDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'suga',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(sugaDefenseOffset(p,s,actual,'Suga blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
test('Suga painter does not change the existing jumper frames or ball path',()=>{
 const a=actor('shoot',12),s=sprite('shoot',4);
 for (const view of [false,true]){
  assert.equal(sugaPalm(a,s,held),null);
  assert.equal(sugaOffset(a,s,held,view,1,1),null);
 }
});
