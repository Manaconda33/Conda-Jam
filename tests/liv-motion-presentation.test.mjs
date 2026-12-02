import assert from 'node:assert/strict';
import test from 'node:test';
import {livPalm,livOffset} from '../src/render/liv-motion-presentation.mjs';
import {livStealPaintTick,livStealFront,livDefensePalm,livDefenseOffset} from '../src/render/liv-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'liv',name:'Liv',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'liv',src:'./public/assets/animation/liv-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'liv'};
test('Liv paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('layup',9),s=sprite('layup',4);
 assert.ok(livPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(livPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(livPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(livPalm({...p,id:'toph'},s,held),null);
 assert.equal(livPalm(p,{...s,flip:true},held),null);
 assert.equal(livPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(livPalm(actor('layup',10),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('layup',10,f),ss=sprite('layup',5,f),shot={mode:'shot',ownerId:null,lastTouch:'liv'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(livOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Liv uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(livPalm(p,s,miss),null);
 assert.equal(livOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'liv'};
 assert.ok(livOffset(p,s,lob,true,1,1));
 assert.equal(livPalm(p,s,lob),null);
 assert.ok(livPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Liv poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'liv',x:100,y:50,z:1};
 const ev='Liv pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(livStealPaintTick(p,ball,ev),5);
 assert.ok(livStealFront(p,ball,ev,true));
 assert.equal(livStealFront(p,ball,ev,false),false);
 assert.equal(livStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(livStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(livDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.ok(livDefensePalm(actor('steal',5),sprite('steal',4),held)?.every(Number.isFinite));
});
test('Liv does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(livDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'liv',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(livDefenseOffset(p,s,actual,'Liv blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
test('Liv painter does not change the existing jumper frames or ball path',()=>{
 const a=actor('shoot',12),s=sprite('shoot',4);
 for (const view of [false,true]){
  assert.equal(livPalm(a,s,held),null);
  assert.equal(livOffset(a,s,held,view,1,1),null);
 }
});
