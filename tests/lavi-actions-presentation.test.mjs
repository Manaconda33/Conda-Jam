import test from 'node:test';
import assert from 'node:assert/strict';
import {laviHandPalm} from '../src/render/lavi-hand-presentation.mjs';
import {laviJumperOffset,laviJumperPalm,laviJumperMarker} from '../src/render/lavi-jumper-presentation.mjs';
import {laviBlockOffset} from '../src/render/lavi-block-presentation.mjs';
const p=(clip='shoot',tick=8,facing=1,z=1)=>({id:'lavi',facing,z,animation:{clip,tick}});
const s=(clip='shoot',frame=3,flip=false)=>({clip,frame,flip,src:'./public/assets/animation/lavi-'+clip+'-right.webp',production:true,libraryId:'lavi'});
const ball={ownerId:'lavi',mode:'carried'};
test('controlled badge yields only for Lavi airborne from playable shot art',()=>{
 for(const f of [-1,1]){
  const actor=p('shoot',8,f);
  assert.equal(laviJumperMarker(actor,100,true),100-f*20);
  assert.equal(laviJumperMarker(actor,100,false),100);
  assert.equal(laviJumperMarker({...actor,z:0},100,true),100);
  assert.equal(laviJumperMarker({...actor,id:'krios'},100,true),100);
 }
});
test('only exact authored bridge at the native sample has a dedicated palm',()=>{
 for(const f of [-1,1]){
  const actor=p('shoot',8,f), sprite={...s('shoot',3,f===-1),sx:0,sy:192};
  assert.ok(laviJumperPalm(actor,sprite,ball));
  for(const v of [{...sprite,sx:96},{...sprite,src:'./stock.webp'},{...sprite,flip:f!==-1},{...sprite,libraryId:'krios'},{...sprite,production:false}])assert.equal(laviJumperPalm(actor,v,ball),null);
  assert.equal(laviJumperPalm(p('shoot',7,f),sprite,ball),null);
  for(const b of [{...ball,mode:'shot'},{...ball,mode:'loose'},{...ball,ownerId:'krios'}])assert.equal(laviJumperPalm(actor,sprite,b),null);
  assert.equal(laviJumperPalm(p('shoot',13,f),s('shoot',5,f===-1),ball),null);
 }
});
test('only Lavi draw offsets track native rise and are zero on ground',()=>{
 for(const clip of ['shoot','block']){
  const cb=clip==='shoot'?laviJumperOffset:laviBlockOffset;
  for(const f of [-1,1]){
   const sprite=s(clip,3,f===-1);
   const actor=p(clip,5,f,1.67);
   const off=cb(actor,sprite,false,1,1);
   assert.ok(off[1]<0);
   assert.deepEqual(cb({...actor,z:actor.z/2},sprite,false,1,1),off.map(x=>x*.5));
   assert.equal(cb({...actor,z:0},sprite,false,1,1),null);
   assert.equal(cb({...actor,id:'krios'},sprite,false,1,1),null);
   assert.equal(cb(actor,{...sprite,flip:f!==-1},false,1,1),null);
  }
 }
});
test('owned hand fit requires matching authored clips, real acquisition and safe mirrored source',()=>{
 for(const [clip,tick,frame] of [['pickup',7,3],['receive',5,3],['rebound',5,3]]){
  for(const f of [-1,1]){
   const actor=p(clip,tick,f),sprite=s(clip,frame,f===-1);
   assert.ok(laviHandPalm(actor,sprite,ball));
   assert.equal(laviHandPalm(p(clip,tick-3,f),sprite,ball),null);
   assert.equal(laviHandPalm(actor,{...sprite,frame:0},ball),null);
   assert.equal(laviHandPalm(actor,{...sprite,libraryId:'krios'},ball),null);
   for(const b of [{...ball,mode:'pass'},{...ball,mode:'loose'},{...ball,ownerId:'krios'}])assert.equal(laviHandPalm(actor,sprite,b),null);
  }
 }
});

import {laviStealPaintTick,laviStealFront,laviActionPalm,laviActionOffset} from '../src/render/lavi-actions-presentation.mjs';
import {laviLayupPalm,laviLayupOffset} from '../src/render/lavi-layup-presentation.mjs';
import {laviDunkPalm} from '../src/render/lavi-dunk-presentation.mjs';
test('poke and real acquisition have distinct soundness guards without altering native clock',()=>{
 const actor={...p('steal',0),name:'Lavi'};
 const loose={ownerId:null,lastTouch:'lavi',mode:'loose'}, event='Lavi pokes it loose!';
 assert.equal(laviStealPaintTick(actor,loose,event),5);
 assert.equal(actor.animation.tick,0);
 assert.equal(laviStealFront(actor,loose,event,true),true);
 assert.equal(laviStealFront(actor,loose,event,false),false);
 assert.equal(laviStealPaintTick(actor,loose,'Krios grabs the ball'),null);
 assert.equal(laviStealPaintTick(actor,{...loose,lastTouch:'krios'},event),null);
 assert.equal(laviStealPaintTick(p('steal',5),ball,''),8);
 assert.equal(laviStealPaintTick(p('steal',5),{...ball,ownerId:'krios'},''),null);
 assert.equal(laviActionPalm(p('steal',5),s('steal',4),ball),null);
 assert.deepEqual(laviActionPalm(p('steal',5),s('steal',5),ball),[65,53]);
});
test('passes and both layups leave native release and any unowned ball unmodified',()=>{
 for(const f of [-1,1]){
  for(const k of ['pass-overhead','pass-behind']){
   const sprite=s(k,2,f<0);
   assert.ok(laviActionPalm(p(k,6,f),sprite,ball));
   assert.equal(laviActionPalm(p(k,7,f),sprite,ball),null);
   assert.ok(laviActionOffset(p(k,7,f),sprite,ball,'',true,1,1));
   assert.equal(laviActionOffset(p(k,7,f),{...sprite,libraryId:'myth'},ball,'',true,1,1),null);
  }
  for(const [k,t] of [['layup',10],['layup-reverse',12]]){
   const sprite=s(k,3,f<0);
   assert.ok(laviLayupPalm(p(k,t-1,f),sprite,ball));
   assert.equal(laviLayupPalm(p(k,t,f),sprite,ball),null);
   assert.equal(laviLayupPalm(p(k,t-1,f),sprite,{...ball,mode:'shot'}),null);
   assert.ok(laviLayupOffset(p(k,t,f),sprite,true,1,1));
   assert.equal(laviLayupOffset(p(k,t,f,0),sprite,true,1,1),null);
  }
 }
});
test('dunk art only fits an owned ball before native release and checks exact atlas and facing',()=>{
 for(const f of [-1,1]){
  const kind='dunk-power', atlas={...s(kind,9,f<0),sx:96,sy:288};
  const actor=p(kind,20,f,5);
  assert.ok(laviDunkPalm(actor,atlas,ball,true));
  assert.equal(laviDunkPalm(actor,{...atlas,sy:96},ball,true),null);
  assert.equal(laviDunkPalm(actor,atlas,ball,false),null);
  assert.equal(laviDunkPalm(actor,atlas,{...ball,mode:'pass'},true),null);
  assert.equal(laviDunkPalm(p(kind,21,f,5),atlas,ball,true),null);
 }
});
