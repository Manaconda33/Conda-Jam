import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {teams} from '../src/content/teams.js';
import {animationClips,anchorTick} from '../src/core/animation.js';
import {animationAssetManifest} from '../src/content/animation-assets.js';
import {selectProductionSprite} from '../src/render/animation-sprites.js';
import {sixFootJumpPalm,sixFootJumpOffset,sixFootSkillPalm,sixFootSkillOffset,sixFootDunkPalm,sixFootDunkOffset} from '../src/render/6foot10-motion-presentation.mjs';
import {sixFootDefensePalm,sixFootDefenseOffset,sixFootStealFront,sixFootStealPaintTick} from '../src/render/6foot10-defense-presentation.mjs';
const id='6foot10', p0=teams.flatMap(t=>t.roster).find(x=>x.id===id);
const sha=x=>createHash('sha256').update(x).digest('hex');
const actor=(clip,tick,facing=1)=>({...p0,facing,animation:{clip,tick}});
const spr=(clip,frame,facing=1)=>({production:true,libraryId:id,clip,frame,flip:facing===-1,src:'./public/assets/animation/'+id+'-'+clip+'-right.webp'});
const owned={mode:'carried',ownerId:id,lastTouch:id};
test('6foot10 has exactly 29 tracked moves, including 251 new reviewed source drawings',()=>{
 const ch=animationAssetManifest.characters[id];
 assert.equal(p0.stats.dunk,98);
 assert.equal(ch.mirrorSafe,true);assert.equal(ch.mirrorReview.status,'reviewed');
 const right=ch.directions.right;
 assert.equal(Object.keys(right).length,Object.keys(animationClips).length);
 const keep=new Set(['idle','idle-ball','dribble','run','dribble-run']);
 const fresh=Object.entries(right).filter(([k])=>!keep.has(k));
 assert.equal(fresh.length,24);
 const hashes=new Set();
 for(const [key,e] of fresh){
  assert.equal(e.frames.length,animationClips[key].frames.length,key);
  assert.equal(e.reviewed,true,key);
  assert.equal(e.source,'imagegen',key);
  const blob=readFileSync(new URL('../'+e.src.slice(2),import.meta.url));
  assert.equal(sha(blob),e.sha256,key);
  for(const x of e.frames)hashes.add(x.hash);
  for(const source of [e.provenance,...e.provenance.extraSourceRecords]){
   assert.equal(sha(readFileSync(new URL('../'+source.raw,import.meta.url))),source.rawSha256,key);
   assert.equal(sha(source.prompt),source.promptSha256,key);
  }
 }
 assert.equal(hashes.size,251);
});
test('6foot10 stock right sheets use exact candidate atlases in both facings, including standalone data URLs',()=>{
 const pilot=animationAssetManifest.characters[id], clip=pilot.directions.right.shoot, embedded='data:image/webp;base64,AQID';
 const next={characters:{[id]:{...pilot,directions:{right:{shoot:{...clip,authoredSource:clip.src,src:embedded}}}}}};
 const images=new Map([[embedded,{complete:true,naturalWidth:clip.columns*96,naturalHeight:clip.rows*96,file:embedded}]]);
 for(const f of [-1,1])for(const stage of [false,true]){
  const shot=selectProductionSprite(actor('shoot',anchorTick('shoot','release'),f),{images,manifest:next,stage});
  assert.equal(shot.src,clip.src);assert.equal(shot.flip,f===-1);
  assert.equal(shot.frame,5);
 }
});
test('render palms attach only to owned carry in exact reviewed sprites, not a shot',()=>{
 const specimens=[
  [sixFootJumpPalm,sixFootJumpOffset,'shoot',8,3,13],
  [sixFootSkillPalm,sixFootSkillOffset,'layup-reverse',9,3,12],
  [sixFootDunkPalm,null,'dunk-clutch',18,8,21],
 ];
 for(const [palm,offset,k,t,f,r] of specimens){
  const actor0=actor(k,t,-1),s=spr(k,f,-1),a=structuredClone(actor0), b=structuredClone(owned);
  assert.ok(palm(actor0,s,b).every(Number.isFinite));
  if(offset)assert.ok(offset(actor0,s,true,1,1).every(Number.isFinite));
  assert.equal(palm({...actor0,id:'krios'},s,b),null);
  assert.equal(palm(actor0,{...s,src:'wrong'},b),null);
  assert.equal(palm(actor0,{...s,flip:false},b),null);
  assert.equal(palm(actor0,s,{...b,ownerId:'krios'}),null);
  assert.equal(palm(actor(k,r,-1),s,b),null);
  assert.equal(palm(actor0,s,{mode:'shot',ownerId:null}),null);
  assert.deepEqual(actor0,a);assert.deepEqual(b,owned);
 }
});
test('alley-oop paint waits for real possession and does not snap a false or redirected lob',()=>{
 const p=actor('alley-oop-reverse',9),s=spr('alley-oop-reverse',4);
 const incoming={mode:'pass',ownerId:null,aerialTargetId:id};
 assert.equal(sixFootDunkPalm(p,s,incoming),null);
 assert.ok(sixFootDunkOffset(p,s,incoming,true,1,1).every(Number.isFinite));
 assert.equal(sixFootDunkOffset(p,s,{...incoming,aerialTargetId:'krios'},true,1,1),null);
 assert.equal(sixFootDunkOffset(p,s,{mode:'loose'},true,1,1),null);
 assert.ok(sixFootDunkPalm(actor('alley-oop-reverse',10),spr('alley-oop-reverse',5),owned).every(Number.isFinite));
});
test('presentation-only steal confirms actual event and cannot react to a stale loose ball',()=>{
 const p=actor('steal',0);p.animation.action={kind:'catch',mode:'loose'};
 const b={mode:'loose',ownerId:null,lastTouch:id},ev='6foot10 pokes it loose!';
 assert.equal(sixFootStealPaintTick(p,b,ev),5);
 assert.equal(sixFootStealFront(p,b,ev,true),true);
 assert.equal(sixFootStealFront(p,b,ev,false),false);
 assert.equal(sixFootStealFront(p,{...b,lastTouch:'krios'},ev,true),false);
 assert.equal(sixFootStealPaintTick({...p,animation:{clip:'steal',tick:0}},b,ev),null);
 assert.equal(sixFootStealPaintTick(actor('steal',5),owned,ev),6);
 assert.ok(sixFootDefensePalm(actor('steal',6),spr('steal',4),owned).every(Number.isFinite));
});
test('unreachable high ball draws the stock block pose and no synthetic contact',()=>{
 const p={...actor('block',5),x:100,y:50},s=spr('block',2);
 const high={mode:'shot',x:100,y:50,z:14,ownerId:null,lastTouch:'krios'};
 assert.equal(sixFootDefenseOffset(p,s,high,'Tip-off!',true,1,1),null);
 const hit={...high,mode:'loose',z:5,lastTouch:id};
 assert.ok(sixFootDefenseOffset(p,s,hit,'6foot10 blocks the shot!',false,1,1).every(Number.isFinite));
});
