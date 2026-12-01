import assert from 'node:assert/strict';
import {test} from 'node:test';
import {colossusHandPalm,colossusBlockOffset} from '../src/render/colossus-hand-presentation.mjs';
import {colossusAuthoredSource} from '../src/render/colossus-source-presentation.mjs';
const player=(clip,tick)=>({id:'colossus',animation:{clip,tick}});
const sprite=(clip,frame)=>({production:true,frame,src:'./public/assets/animation/colossus-'+clip+'-right.webp'});
const ball={mode:'carried',ownerId:'colossus'};
test('Only native owned pickup, rebound and receive are visually tethered',()=>{
 for(const [k,i,before,at,palm] of [['pickup',3,6,7,[56,83]],['receive',2,3,4,[59,50]],['rebound',3,4,5,[61,42]]]){
  assert.deepEqual(colossusHandPalm(player(k,at),sprite(k,i),ball),palm);
  assert.equal(colossusHandPalm(player(k,before),sprite(k,i),ball),null);
  for(const b of [{...ball,mode:'loose'},{...ball,mode:'pass'},{...ball,ownerId:'cilia'}])assert.equal(colossusHandPalm(player(k,at),sprite(k,i),b),null);
  assert.equal(colossusHandPalm({...player(k,at),id:'cilia'},sprite(k,i),ball),null);
  assert.equal(colossusHandPalm(player(k,at),{...sprite(k,i),production:false},ball),null);
 }
});
test('Standalone accepts only the registered Colossus original-authored clip',()=>{
 const s={...sprite('pickup',3),src:'data:image/webp;base64,AA==',classification:'original-authored',clip:'pickup',libraryId:'colossus'};
 assert.ok(colossusAuthoredSource(s,'pickup'));
 assert.equal(colossusAuthoredSource(s,'shoot'),false);
 assert.equal(colossusAuthoredSource({...s,libraryId:'cilia'},'pickup'),false);
 assert.equal(colossusAuthoredSource({...s,classification:'production-fallback-donor'},'pickup'),false);
});
test('Block alignment is lens-aware, restricted to reviewed aerial Colossus art',()=>{
 const s=sprite('block',2),p={...player('block',5),z:1};
 assert.deepEqual(colossusBlockOffset(p,s,false,1,1),[-7,4]);
 assert.deepEqual(colossusBlockOffset(p,s,true,1,1),[0,5]);
 for(const q of [{...p,id:'cilia'},{...p,z:0},{...player('block',8),z:1}])assert.equal(colossusBlockOffset(q,s,true,1,1),null);
});
