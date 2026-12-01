import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dragonQueenHandPalm,dragonQueenBlockOffset} from '../src/render/dragon-queen-hand-presentation.mjs';
import {dragonQueenAuthoredSource} from '../src/render/dragon-queen-source-presentation.mjs';
const p=(clip,tick)=>({id:'dragon-queen',animation:{clip,tick}});
const s=(clip,frame)=>({production:true,frame,src:'./public/assets/animation/dragon-queen-'+clip+'-right.webp'});
const b={mode:'carried',ownerId:'dragon-queen'};
test('Dragon Queen paints only her own held ball once native transfer has happened',()=>{
 for(const [clip,frame,anchor,mark] of [['pickup',3,7,[80,89]],['receive',2,4,[88,64]],['rebound',3,5,[86,21]]]){
  assert.deepEqual(dragonQueenHandPalm(p(clip,anchor),s(clip,frame),b),mark);
  assert.equal(dragonQueenHandPalm(p(clip,anchor-1),s(clip,frame),b),null);
  assert.equal(dragonQueenHandPalm(p(clip,anchor),s(clip,frame),{...b,mode:'loose'}),null);
  assert.equal(dragonQueenHandPalm(p(clip,anchor),s(clip,frame),{...b,ownerId:'colossus'}),null);
  assert.equal(dragonQueenHandPalm({...p(clip,anchor),id:'colossus'},s(clip,frame),b),null);
  assert.equal(dragonQueenHandPalm(p(clip,anchor),{...s(clip,frame),production:false},b),null);
 }
});
test('Reviewed aerial block alignment only affects Dragon Queen and matches each lens',()=>{
 const a={...p('block',5),z:1},r=s('block',2);
 assert.deepEqual(dragonQueenBlockOffset(a,r,false,1,1),[-28,-8]);
 assert.deepEqual(dragonQueenBlockOffset(a,r,true,1,1),[-20,-8]);
 assert.equal(dragonQueenBlockOffset({...a,z:0},r,true,1,1),null);
 assert.equal(dragonQueenBlockOffset({...a,id:'colossus'},r,true,1,1),null);
});
test('Offline admits only matching Dragon Queen original-authored clip and library',()=>{
 const r={...s('block',2),src:'data:image/webp;base64,AA==',libraryId:'dragon-queen',clip:'block',classification:'original-authored'};
 assert.equal(dragonQueenAuthoredSource(r,'block'),true);
 assert.equal(dragonQueenAuthoredSource(r,'receive'),false);
 assert.equal(dragonQueenAuthoredSource({...r,libraryId:'colossus'},'block'),false);
 assert.equal(dragonQueenAuthoredSource({...r,classification:'derived-palette'},'block'),false);
});
test('Rebound lowers its own held ball through the exact upper-chest recovery cel only',()=>{
 const alternate={...s('rebound',4),sx:0,sy:96};
 for(const tick of [7,8])assert.deepEqual(dragonQueenHandPalm(p('rebound',tick),alternate,b),[98.5,40.5]);
 assert.deepEqual(dragonQueenHandPalm(p('rebound',9),alternate,b),[109,56]);
 assert.deepEqual(dragonQueenHandPalm(p('rebound',7),{...alternate,sy:0},b),[109,56]);
 assert.equal(dragonQueenHandPalm(p('rebound',7),alternate,{...b,mode:'loose'}),null);
});
