import assert from 'node:assert/strict';
import {test} from 'node:test';
import {deaHandPalm,deaBlockOffset} from '../src/render/dea-hand-presentation.mjs';
import {deaAuthoredSource} from '../src/render/dea-source-presentation.mjs';
const p=(clip,tick)=>({id:'dea',animation:{clip,tick}});
const s=(clip,frame)=>({production:true,frame,src:'./public/assets/animation/dea-'+clip+'-right.webp'});
const b={mode:'carried',ownerId:'dea'};
test('Dea paints only her own held ball once native transfer has happened',()=>{
 for(const [clip,frame,anchor,mark] of [['pickup',3,7,[50,88]],['receive',2,4,[55,52]],['rebound',3,5,[64,26]]]){
  assert.deepEqual(deaHandPalm(p(clip,anchor),s(clip,frame),b),mark);
  assert.equal(deaHandPalm(p(clip,anchor-1),s(clip,frame),b),null);
  assert.equal(deaHandPalm(p(clip,anchor),s(clip,frame),{...b,mode:'loose'}),null);
  assert.equal(deaHandPalm(p(clip,anchor),s(clip,frame),{...b,ownerId:'colossus'}),null);
  assert.equal(deaHandPalm({...p(clip,anchor),id:'colossus'},s(clip,frame),b),null);
  assert.equal(deaHandPalm(p(clip,anchor),{...s(clip,frame),production:false},b),null);
 }
});
test('Reviewed aerial block alignment only affects Dea and matches each lens',()=>{
 const a={...p('block',5),z:1},r=s('block',2);
 assert.deepEqual(deaBlockOffset(a,r,false,1,1),[2,-23]);
 assert.deepEqual(deaBlockOffset(a,r,true,1,1),[7,-11]);
 assert.equal(deaBlockOffset({...a,z:0},r,true,1,1),null);
 assert.equal(deaBlockOffset({...a,id:'colossus'},r,true,1,1),null);
});
test('Offline admits only matching Dea original-authored clip and library',()=>{
 const r={...s('block',2),src:'data:image/webp;base64,AA==',libraryId:'dea',clip:'block',classification:'original-authored'};
 assert.equal(deaAuthoredSource(r,'block'),true);
 assert.equal(deaAuthoredSource(r,'receive'),false);
 assert.equal(deaAuthoredSource({...r,libraryId:'colossus'},'block'),false);
 assert.equal(deaAuthoredSource({...r,classification:'derived-palette'},'block'),false);
});
