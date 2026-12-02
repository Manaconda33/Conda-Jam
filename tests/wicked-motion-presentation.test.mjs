import assert from 'node:assert/strict';
import test from 'node:test';
import {wickedPalm,wickedOffset} from '../src/render/wicked-motion-presentation.mjs';
import {wickedStealPaintTick,wickedStealFront,wickedDefensePalm,wickedDefenseOffset} from '../src/render/wicked-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'wicked',name:'Wicked',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'wicked',src:'./public/assets/animation/wicked-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'wicked'};
test('Wicked paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('layup',9),s=sprite('layup',4);
 assert.ok(wickedPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(wickedPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(wickedPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(wickedPalm({...p,id:'toph'},s,held),null);
 assert.equal(wickedPalm(p,{...s,flip:true},held),null);
 assert.equal(wickedPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(wickedPalm(actor('layup',10),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('layup',10,f),ss=sprite('layup',5,f),shot={mode:'shot',ownerId:null,lastTouch:'wicked'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(wickedOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Wicked uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(wickedPalm(p,s,miss),null);
 assert.equal(wickedOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'wicked'};
 assert.ok(wickedOffset(p,s,lob,true,1,1));
 assert.equal(wickedPalm(p,s,lob),null);
 assert.ok(wickedPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Wicked poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'wicked',x:100,y:50,z:1};
 const ev='Wicked pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(wickedStealPaintTick(p,ball,ev),5);
 assert.ok(wickedStealFront(p,ball,ev,true));
 assert.equal(wickedStealFront(p,ball,ev,false),false);
 assert.equal(wickedStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(wickedStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(wickedDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.ok(wickedDefensePalm(actor('steal',5),sprite('steal',4),held)?.every(Number.isFinite));
});
test('Wicked does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(wickedDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'wicked',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(wickedDefenseOffset(p,s,actual,'Wicked blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
test('Wicked painter does not change the existing jumper frames or ball path',()=>{
 const a=actor('shoot',12),s=sprite('shoot',4);
 for (const view of [false,true]){
  assert.equal(wickedPalm(a,s,held),null);
  assert.equal(wickedOffset(a,s,held,view,1,1),null);
 }
});
