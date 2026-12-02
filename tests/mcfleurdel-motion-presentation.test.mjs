import assert from 'node:assert/strict';
import test from 'node:test';
import {mcfleurdelPalm,mcfleurdelOffset} from '../src/render/mcfleurdel-motion-presentation.mjs';
import {mcfleurdelStealPaintTick,mcfleurdelStealFront,mcfleurdelDefensePalm,mcfleurdelDefenseOffset} from '../src/render/mcfleurdel-defense-presentation.mjs';
const actor=(clip,tick,facing=1)=>({id:'mcfleurdel',name:'McFleurdel',facing,animation:{clip,tick}});
const sprite=(clip,frame,facing=1)=>({clip,frame,flip:facing===-1,production:true,libraryId:'mcfleurdel',src:'./public/assets/animation/mcfleurdel-'+clip+'-right.webp'});
const held={mode:'carried',ownerId:'mcfleurdel'};
test('McFleurdel reduces paint gap only on the exact owned production pose',()=>{
 const p=actor('shoot',12),s=sprite('shoot',4);
 assert.ok(mcfleurdelPalm(p,s,held)?.every(Number.isFinite));
 assert.equal(mcfleurdelPalm(p,s,{mode:'shot',ownerId:null}),null);
 assert.equal(mcfleurdelPalm(p,s,{...held,ownerId:'krios'}),null);
 assert.equal(mcfleurdelPalm({...p,id:'ria'},s,held),null);
 assert.equal(mcfleurdelPalm(p,{...s,flip:true},held),null);
 assert.equal(mcfleurdelPalm(p,{...s,src:'./public/assets/animation/other.webp'},held),null);
 assert.equal(mcfleurdelPalm(actor('shoot',13),s,held),null);
 for(const f of [-1,1]) for(const view of [false,true]){
  const pp=actor('shoot',13,f),ss=sprite('shoot',5,f),shot={mode:'shot',ownerId:null,lastTouch:'mcfleurdel'};
  const before=JSON.stringify([pp,ss,shot]);
  assert.ok(mcfleurdelOffset(pp,ss,shot,view,1,1).every(Number.isFinite));
  assert.equal(JSON.stringify([pp,ss,shot]),before);
 }
});
test('McFleurdel uses real incoming possession and does not paint a synthetic catch',()=>{
 const a=actor('alley-oop-power',9),s=sprite('alley-oop-power',4),miss={mode:'loose',ownerId:null};
 assert.equal(mcfleurdelPalm(a,s,miss),null);
 assert.equal(mcfleurdelOffset(a,s,miss,false,1,1),null);
 assert.ok(mcfleurdelOffset(a,s,{mode:'pass',ownerId:null,aerialTargetId:'mcfleurdel'},true,1,1));
 assert.equal(mcfleurdelPalm(a,s,{mode:'pass',aerialTargetId:'mcfleurdel'}),null);
 assert.ok(mcfleurdelPalm(actor('alley-oop-power',10),sprite('alley-oop-power',5),held));
});
test('McFleurdel poke never changes the native clock or the loose ball',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch'};
 const ball={mode:'loose',ownerId:null,lastTouch:'mcfleurdel',x:100,y:50,z:1};
 const event='McFleurdel pokes it loose!', snap=JSON.stringify([p,ball]);
 assert.equal(mcfleurdelStealPaintTick(p,ball,event),5);
 assert.ok(mcfleurdelStealFront(p,ball,event,true));
 assert.equal(mcfleurdelStealFront(p,ball,event,false),false);
 assert.equal(mcfleurdelStealPaintTick(p,ball,'Tip-off!'),null);
 assert.equal(mcfleurdelStealPaintTick({...p,id:'ria'},ball,event),null);
 assert.ok(mcfleurdelDefenseOffset(p,sprite('steal',3),ball,event,true,1,1));
 assert.equal(JSON.stringify([p,ball]),snap);
 assert.deepEqual(mcfleurdelDefensePalm(actor('steal',5),sprite('steal',4),held),[64,46]);
});

test('McFleurdel has no visual reach boost for a deliberate high miss',()=>{
 const p=actor('block',5);p.x=100;p.y=50;
 const s=sprite('block',2);
 const high={mode:'shot',ownerId:null,x:101,y:50,z:12};
 assert.equal(mcfleurdelDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const deflect={mode:'loose',ownerId:null,lastTouch:'mcfleurdel',x:101,y:50,z:6.6};
 const copy=JSON.stringify(deflect);
 assert.ok(mcfleurdelDefenseOffset(p,s,deflect,'McFleurdel blocks the shot!',true,1,1));
 assert.equal(JSON.stringify(deflect),copy);
});
