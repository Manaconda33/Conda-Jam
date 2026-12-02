import assert from 'node:assert/strict';
import test from 'node:test';
import {gummiefishPalm,gummiefishOffset} from '../src/render/gummiefish-motion-presentation.mjs';
import {gummiefishStealPaintTick,gummiefishStealFront,gummiefishDefensePalm,gummiefishDefenseOffset} from '../src/render/gummiefish-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'gummiefish',name:'Gummiefish',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'gummiefish',src:'./public/assets/animation/gummiefish-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'gummiefish'};
test('Gummiefish reduces paint gap only on the exact owned production pose',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.deepEqual(gummiefishPalm(p,s,held),[66,12]);
 assert.equal(gummiefishPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(gummiefishPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(gummiefishPalm({...p,id:'ria'},s,held),null);
 assert.equal(gummiefishPalm(p,{...s,flip:true},held),null);
 assert.equal(gummiefishPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(gummiefishPalm(actor('shoot',13),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('shoot',13,f),ss=sprite('shoot',5,f),shot={mode:'shot',ownerId:null,lastTouch:'gummiefish'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(gummiefishOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('Gummiefish uses real incoming possession and does not paint a synthetic catch',()=>{
 const a=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(gummiefishPalm(a,s,miss),null);
 assert.equal(gummiefishOffset(a,s,miss,false,1,1),null);
 assert.ok(gummiefishOffset(a,s,{mode:'pass',ownerId:null,aerialTargetId:'gummiefish'},true,1,1));
 assert.equal(gummiefishPalm(a,s,{mode:'pass',aerialTargetId:'gummiefish'}),null);
 assert.ok(gummiefishPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('Gummiefish poke never changes the native clock or the loose ball',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'gummiefish',x:100,y:50,z:1};
 const event='Gummiefish pokes it loose!', snap=JSON.stringify([p,ball]);
 assert.equal(gummiefishStealPaintTick(p,ball,event),5);
 assert.ok(gummiefishStealFront(p,ball,event,true));
 assert.equal(gummiefishStealFront(p,ball,event,false),false);
 assert.equal(gummiefishStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(gummiefishStealPaintTick({...p,id:'ria'},ball,event),null);
 assert.ok(gummiefishDefenseOffset(p,sprite('steal',3),ball,event,true,1,1));
 assert.equal(JSON.stringify([p,ball]),snap);
 assert.deepEqual(gummiefishDefensePalm(actor('steal',5),sprite('steal',4),held),[68,45]);
});
