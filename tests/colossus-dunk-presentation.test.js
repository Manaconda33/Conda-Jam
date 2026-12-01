import assert from 'node:assert/strict';
import {test} from 'node:test';
import {colossusDunkPalm,colossusOopCatchOffset} from '../src/render/colossus-dunk-presentation.mjs';
const actor=(k,tick)=>({id:'colossus',z:3,animation:{clip:k,tick}});
const src=(k,frame,sy=96)=>({production:true,src:'./public/assets/animation/colossus-'+k+'-right.webp',frame,sy});
const owned={ownerId:'colossus',mode:'carried'};
test('Dunk contact uses native possession and never paints an unowned or released ball',()=>{
 for(const k of ['dunk-power','dunk-windmill','dunk-reverse','dunk-360','dunk-tomahawk','dunk-double','dunk-clutch','dunk-scythe','alley-oop-power','alley-oop-reverse']){
  const p=actor(k,10),s=src(k,5);
  assert.ok(colossusDunkPalm(p,s,owned,false));
  assert.equal(colossusDunkPalm(p,s,{ownerId:null,mode:'pass'},false),null);
  assert.equal(colossusDunkPalm(actor(k,21),s,owned,true),null);
  assert.equal(colossusDunkPalm(p,{...s,src:'./other.webp'},owned,true),null);
  assert.notDeepEqual(colossusDunkPalm(actor(k,20),src(k,9,288),owned,false),colossusDunkPalm(actor(k,20),src(k,9,288),owned,true));
 }
});
test('Stage airborne catch pose alignment applies only to the exact two aerial lob clips',()=>{
 const s=src('alley-oop-reverse',5);
 assert.deepEqual(colossusOopCatchOffset(actor('alley-oop-reverse',10),s,true,1,1),[-5,-17]);
 assert.equal(colossusOopCatchOffset(actor('alley-oop-reverse',10),s,false,1,1),null);
 assert.equal(colossusOopCatchOffset(actor('alley-oop-reverse',14),s,true,1,1),null);
 assert.equal(colossusOopCatchOffset(actor('dunk-power',10),src('dunk-power',5),true,1,1),null);
});
