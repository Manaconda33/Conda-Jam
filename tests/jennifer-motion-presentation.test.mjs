import assert from 'node:assert/strict';
import test from 'node:test';
import {jenniferPalm,jenniferOffset} from '../src/render/jennifer-motion-presentation.mjs';
import {jenniferStealPaintTick,jenniferStealFront,jenniferDefensePalm,jenniferDefenseOffset} from '../src/render/jennifer-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'jennifer',name:'Jennifer',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'jennifer',src:'./public/assets/animation/jennifer-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'jennifer'};
test('Jennifer paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('layup',9),s=sprite('layup',4);
 assert.ok(jenniferPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(jenniferPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(jenniferPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(jenniferPalm({...p,id:'toph'},s,held),null);
 assert.equal(jenniferPalm(p,{...s,flip:true},held),null);
 assert.equal(jenniferPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(jenniferPalm(actor('layup',10),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('layup',10,f),ss=sprite('layup',5,f),shot={mode:'shot',ownerId:null,lastTouch:'jennifer'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(jenniferOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Jennifer uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(jenniferPalm(p,s,miss),null);
 assert.equal(jenniferOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'jennifer'};
 assert.ok(jenniferOffset(p,s,lob,true,1,1));
 assert.equal(jenniferPalm(p,s,lob),null);
 assert.ok(jenniferPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Jennifer poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'jennifer',x:100,y:50,z:1};
 const ev='Jennifer pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(jenniferStealPaintTick(p,ball,ev),5);
 assert.ok(jenniferStealFront(p,ball,ev,true));
 assert.equal(jenniferStealFront(p,ball,ev,false),false);
 assert.equal(jenniferStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(jenniferStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(jenniferDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.ok(jenniferDefensePalm(actor('steal',5),sprite('steal',4),held)?.every(Number.isFinite));
});
test('Jennifer does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(jenniferDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'jennifer',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(jenniferDefenseOffset(p,s,actual,'Jennifer blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
test('Jennifer normal and charged jumper release keep painted contact separate from flight',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.ok(jenniferPalm(p,s,held));
 assert.equal(jenniferPalm(actor('shoot',13),s,held),null);
 for(const view of [false,true])assert.ok(jenniferOffset(actor('shoot',13),s,{mode:'shot',ownerId:null,lastTouch:'jennifer'},view,1,1)?.every(Number.isFinite));
});
