import test from 'node:test';
import assert from 'node:assert/strict';
import {annaPickupDisplay,annaPickupArtTick} from '../src/render/anna-pickup-presentation.mjs';
const loose=Object.freeze({mode:'loose',x:102,y:50,z:.4});
const held=Object.freeze({mode:'carried',x:101.5,y:50,z:1.1,ownerId:'anna'});
const actor=(id,tick)=>({id,animation:{clip:'pickup',tick}});
test('only Anna and only a fresh live pickup can display the handoff',()=>{
 const at6=actor('anna',6),g=annaPickupDisplay(loose,null,at6,null,946);
 assert.equal(g.point,loose);
 for (const [t,z] of [[7,.4],[8,.75],[9,1.1]]){
  const a=actor('anna',t),{point}=annaPickupDisplay(held,a,a,g.memo,940+t);
  assert.ok(Math.abs(point.z-z)<1e-12);
 }
 for(const [id,tick,owner,useMemo] of [['myth',7,'myth',true],['anna',7,'myth',true],['anna',7,'anna',false]]){
  const a=actor(id,tick),other=owner===id?a:actor(owner,tick);
  assert.equal(annaPickupDisplay(held,other,a,useMemo?g.memo:null,947).point,held);
 }
 const a=actor('anna',7);
 assert.equal(annaPickupDisplay(held,a,a,g.memo,970).point,held);
 assert.equal(held.z,1.1);
 assert.equal(annaPickupArtTick(a,'pickup',7,{reviewed:true}),6);
 assert.equal(annaPickupArtTick(a,'pickup',8,{reviewed:true}),7);
 assert.equal(annaPickupArtTick(a,'pickup',7,{reviewed:false}),7);
 assert.equal(annaPickupArtTick(actor('myth',7),'pickup',7,{reviewed:true}),7);
});
test('rebound holds the observed catch point until Anna lowers her hands',()=>{
 const a={id:'anna',animation:{clip:'rebound',tick:4}};
 const b=Object.freeze({mode:'loose',x:103,y:50,z:1.79});
 const memo=annaPickupDisplay(b,null,a,null,104).memo;
 for(const [t,z] of [[5,1.79],[6,1.79],[7,1.2518],[8,1.1]]){
   const p={...a,animation:{clip:'rebound',tick:t}};
   const result=annaPickupDisplay(held,p,p,memo,100+t);
   assert.ok(Math.abs(result.point.z-z)<1e-12,[t,result.point.z]);
 }
 const other=actor('anna',7);
 assert.equal(annaPickupDisplay(held,other,other,memo,107).point,held);
 assert.equal(held.z,1.1);
});
