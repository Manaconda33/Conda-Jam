import assert from 'node:assert/strict';
import test from 'node:test';
import {eowPalm,eowOffset} from '../src/render/eow-motion-presentation.mjs';
import {eowStealPaintTick,eowStealFront,eowDefensePalm,eowDefenseOffset} from '../src/render/eow-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'eow',name:'EOW',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'eow',src:'./public/assets/animation/eow-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'eow'};
test('EOW paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('layup',9),s=sprite('layup',4);
 assert.ok(eowPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(eowPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(eowPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(eowPalm({...p,id:'toph'},s,held),null);
 assert.equal(eowPalm(p,{...s,flip:true},held),null);
 assert.equal(eowPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(eowPalm(actor('layup',10),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('layup',10,f),ss=sprite('layup',5,f),shot={mode:'shot',ownerId:null,lastTouch:'eow'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(eowOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('EOW uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(eowPalm(p,s,miss),null);
 assert.equal(eowOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'eow'};
 assert.ok(eowOffset(p,s,lob,true,1,1));
 assert.equal(eowPalm(p,s,lob),null);
 assert.ok(eowPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('EOW poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'eow',x:100,y:50,z:1};
 const ev='EOW pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(eowStealPaintTick(p,ball,ev),5);
 assert.ok(eowStealFront(p,ball,ev,true));
 assert.equal(eowStealFront(p,ball,ev,false),false);
 assert.equal(eowStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(eowStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(eowDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.ok(eowDefensePalm(actor('steal',5),sprite('steal',4),held)?.every(Number.isFinite));
});
test('EOW does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(eowDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'eow',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(eowDefenseOffset(p,s,actual,'EOW blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
test('EOW normal and charged jumper release keep painted contact separate from flight',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.ok(eowPalm(p,s,held));
 assert.equal(eowPalm(actor('shoot',13),s,held),null);
 for(const view of [false,true])assert.ok(eowOffset(actor('shoot',13),s,{mode:'shot',ownerId:null,lastTouch:'eow'},view,1,1)?.every(Number.isFinite));
});
