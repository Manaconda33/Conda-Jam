import test from 'node:test';
import assert from 'node:assert/strict';
const m=await import('../src/render/neon-layup-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e});
const owner={mode:'carried',ownerId:'alex'}, released={mode:'shot',lastTouch:'alex',ownerId:null};
const unit=(clip,tick,id='alex')=>({id,z:2,facing:1,animation:{clip,tick}});
const art=(clip,frame)=>({production:true,src:'./public/assets/animation/alex-'+clip+'-right.webp',frame});
for(const [key,t,frame] of [['layup',10,3],['layup-reverse',12,4]]){
 test(key+' applies held-only display before true release and leaves stocked shots unchanged',()=>{
  assert.ok(m.neonLayupPalm?.(unit(key,t-1),art(key,frame),owner)?.every(Number.isFinite));
  assert.equal(m.neonLayupPalm(unit(key,t),art(key,frame),owner),null);
  assert.equal(m.neonLayupPalm(unit(key,t-1),art(key,frame),released),null);
  assert.equal(m.neonLayupPalm(unit(key,t-1,'anna'),art(key,frame),{...owner,ownerId:'anna'}),null);
  assert.equal(m.neonLayupPalm(unit(key,t-1),{...art(key,frame),src:'other'},owner),null);
  assert.ok(m.neonLayupActorOffset(unit(key,t),art(key,frame),true,1,1)?.every(Number.isFinite));
  assert.equal(m.neonLayupActorOffset({...unit(key,21),z:0},art(key,frame),true,1,1),null);
 });
}
