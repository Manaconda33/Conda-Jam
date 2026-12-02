import assert from 'node:assert/strict';
import test from 'node:test';
import {steebPalm,steebOffset} from '../src/render/steeb-motion-presentation.mjs';
import {steebStealPaintTick,steebStealFront,steebDefensePalm,steebDefenseOffset} from '../src/render/steeb-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'steeb',name:'Steeb',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'steeb',src:'./public/assets/animation/steeb-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'steeb'};
test('Steeb paint uses only an owned ball and the exact authored hand',()=>{
 const p=actor('layup',9),s=sprite('layup',4);
 assert.ok(steebPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(steebPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(steebPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(steebPalm({...p,id:'toph'},s,held),null);
 assert.equal(steebPalm(p,{...s,flip:true},held),null);
 assert.equal(steebPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(steebPalm(actor('layup',10),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('layup',10,f),ss=sprite('layup',5,f),shot={mode:'shot',ownerId:null,lastTouch:'steeb'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(steebOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Steeb uses true incoming possession, without synthesizing a catch',()=>{
 const p=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(steebPalm(p,s,miss),null);
 assert.equal(steebOffset(p,s,miss,false,1,1),null);
 const lob={mode:'pass',ownerId:null,aerialTargetId:'steeb'};
 assert.ok(steebOffset(p,s,lob,true,1,1));
 assert.equal(steebPalm(p,s,lob),null);
 assert.ok(steebPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Steeb poke leaves the native recovery clock and loose ball unchanged',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'steeb',x:100,y:50,z:1};
 const ev='Steeb pokes it loose!', initial=JSON.stringify([p,ball]);
 assert.equal(steebStealPaintTick(p,ball,ev),5);
 assert.ok(steebStealFront(p,ball,ev,true));
 assert.equal(steebStealFront(p,ball,ev,false),false);
 assert.equal(steebStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(steebStealPaintTick({...p,id:'toph'},ball,ev),null);
 assert.ok(steebDefenseOffset(p,sprite('steal',3),ball,ev,true,1,1));
 assert.equal(JSON.stringify([p,ball]),initial);
 assert.ok(steebDefensePalm(actor('steal',5),sprite('steal',4),held)?.every(Number.isFinite));
});
test('Steeb does not appear to touch a deliberate high miss',()=>{
 const p={...actor('block',5),x:100,y:50}, s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(steebDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const actual={...high,lastTouch:'steeb',mode:'loose',z:6.6};
 const initial=JSON.stringify(actual);
 assert.ok(steebDefenseOffset(p,s,actual,'Steeb blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(actual),initial);
});
test('Steeb normal and charged jumper release keep painted contact separate from flight',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.ok(steebPalm(p,s,held));
 assert.equal(steebPalm(actor('shoot',13),s,held),null);
 for(const view of [false,true])assert.ok(steebOffset(actor('shoot',13),s,{mode:'shot',ownerId:null,lastTouch:'steeb'},view,1,1)?.every(Number.isFinite));
});
