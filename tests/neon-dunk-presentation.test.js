import test from 'node:test';
import assert from 'node:assert/strict';
const m=await import('../src/render/neon-dunk-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e});
const u=(clip,tick,id='alex')=>({id,animation:{clip,tick}});
const s=(clip,frame)=>({production:true,src:'./public/assets/animation/alex-'+clip+'-right.webp',frame});
const held={ownerId:'alex',mode:'carried'};
test('Alex dunks use held-only authored palm marks and let stock release own the ball at t21',()=>{
 assert.ok(m.neonDunkPalm?.(u('dunk-power',20),s('dunk-power',9),held)?.every(Number.isFinite));
 assert.equal(m.neonDunkPalm(u('dunk-power',21),s('dunk-power',9),held),null);
 assert.equal(m.neonDunkPalm(u('dunk-power',20),s('dunk-power',9),{...held,mode:'dunk'}),null);
 assert.equal(m.neonDunkPalm(u('dunk-power',20,'anna'),s('dunk-power',9),{...held,ownerId:'anna'}),null);
 assert.equal(m.neonDunkPalm(u('dunk-power',20),{...s('dunk-power',9),src:'other'},held),null);
});
const all=['dunk-power','dunk-windmill','dunk-reverse','dunk-360','dunk-tomahawk','dunk-double','dunk-clutch','dunk-scythe','alley-oop-power','alley-oop-reverse'];
test('every release and loose lob ignore Alex dunk presentation',()=>{
 for(const clip of all){
  for(const stage of [false,true]){
   const art={...s(clip,10),sy:288,sx:stage?96:0};
   for(const t of [21,22,23,30,31,32])assert.equal(m.neonDunkPalm(u(clip,t),art,held,stage),null,clip);
   assert.equal(m.neonDunkPalm(u(clip,9),s(clip,4),{mode:'pass',ownerId:null},stage),null,clip);
   assert.equal(m.neonDunkPalm(u(clip,9),s(clip,4),{mode:'carried',ownerId:'krios'},stage),null,clip);
   assert.ok(m.neonDunkPalm(u(clip,10),s(clip,5),held,stage)?.every(Number.isFinite),clip);
  }
 }
});
test('last carry bridge uses only an exact staged source cel and tick',()=>{
 for(const clip of all){
  const c={...s(clip,9),sx:0,sy:192};
  const b=m.neonDunkPalm(u(clip,20),c,held,true);
  assert.ok(b?.every(Number.isFinite),clip);
  assert.notDeepEqual(m.neonDunkPalm(u(clip,19),c,held,true),b,clip);
  assert.equal(m.neonDunkPalm(u(clip,20),{...c,production:false},held,true),null,clip);
 }
});
