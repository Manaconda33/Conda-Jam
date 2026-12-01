import assert from 'node:assert/strict';
import {test} from 'node:test';
import {indigoBlockOffset} from '../src/render/e-indigo-block-presentation.mjs';
const p=(f=1,t=5,z=1.665)=>Object.freeze({id:'e-indigo',facing:f,z,animation:Object.freeze({clip:'block',tick:t})});
const s=(f=1)=>Object.freeze({production:true,flip:false,clip:'block',libraryId:'e-indigo',src:'./public/assets/animation/e-indigo-block-'+(f>0?'right':'left')+'.webp'});
test('allow exact independent facing block artwork only; no fallback or mirror',()=>{
 for(const f of [-1,1]){
  assert.ok(indigoBlockOffset(p(f),s(f),false,1,1));
  for(const v of [null,s(-f),{...s(f),flip:true},{...s(f),production:false},{...s(f),libraryId:'krios'},{...s(f),clip:'shoot'}])
   assert.equal(indigoBlockOffset(p(f),v,false,1,1),null);
  assert.equal(indigoBlockOffset({...p(f),id:'colossus'},s(f),false,1,1),null);
 }
});
test('envelope is zero at transition edges, smooth, bounded, and variant-local',()=>{
 for(const f of [-1,1]){
  const calc=(t,stage=false,z)=>indigoBlockOffset(p(f,t,z),s(f),stage,1,1);
  for(const t of [-1,0,11,12,Infinity,NaN])assert.equal(calc(t),null);
  assert.equal(calc(5,false,0),null);
  const a=calc(1),b=calc(5),c=calc(10),d=calc(5,true);
  assert.equal(Math.sign(b[0]),-f);
  assert.ok(Math.hypot(...a)<Math.hypot(...b)&&Math.hypot(...c)<Math.hypot(...b));
  assert.notDeepEqual(b,d);
 }
});
