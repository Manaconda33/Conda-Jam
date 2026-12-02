import assert from 'node:assert/strict';
import test from 'node:test';
import {hephPalm,hephOffset} from '../src/render/heph-motion-presentation.mjs';
import {hephStealPaintTick,hephStealFront,hephDefensePalm,hephDefenseOffset} from '../src/render/heph-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'heph',name:'Heph',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'heph',src:'./public/assets/animation/heph-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'heph'};
test('Heph paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.ok(hephPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(hephPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(hephPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(hephPalm({...p,id:'toph'},s,held),null);
 assert.equal(hephPalm(p,{...s,flip:true},held),null);
 assert.equal(hephPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(hephPalm(actor('shoot',13),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('shoot',13,f),ss=sprite('shoot',5,f),shot={mode:'shot',ownerId:null,lastTouch:'heph'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(hephOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Heph uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(hephPalm(p,s,miss),null);
 assert.equal(hephOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'heph'};
 assert.ok(hephOffset(p,s,lob,true,1,1));
 assert.equal(hephPalm(p,s,lob),null);
 assert.ok(hephPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Heph poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'heph',x:100,y:50,z:1};
 const ev='Heph pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(hephStealPaintTick(p,ball,ev),5);
 assert.ok(hephStealFront(p,ball,ev,true));
 assert.equal(hephStealFront(p,ball,ev,false),false);
 assert.equal(hephStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(hephStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(hephDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.deepEqual(hephDefensePalm(actor('steal',5),sprite('steal',4),held),[62,39]);
});
test('Heph does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(hephDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'heph',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(hephDefenseOffset(p,s,actual,'Heph blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
