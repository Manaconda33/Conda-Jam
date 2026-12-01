import test from 'node:test';
import assert from 'node:assert/strict';
const m=await import('../src/render/neon-variant-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e});
const owner={mode:'carried',ownerId:'alex'}, released={mode:'pass',lastTouch:'alex',ownerId:null};
const unit=(clip,tick,id='alex')=>({id,animation:{clip,tick}});
const art=(clip,frame)=>({production:true,src:'./public/assets/animation/alex-'+clip+'-right.webp',frame});
for(const [key,sign] of [['pass-overhead',1],['pass-behind',-1]]){
 test(key+' aligns its held art but leaves the outgoing ball untouched',()=>{
  const s=art(key,2);
  assert.ok(m.neonVariantPalm?.(unit(key,6),s,owner)?.every(Number.isFinite));
  assert.equal(m.neonVariantPalm(unit(key,7),s,owner),null);
  assert.equal(m.neonVariantPalm(unit(key,6),s,released),null);
  assert.equal(m.neonVariantPalm(unit(key,6,'anna'),s,{...owner,ownerId:'anna'}),null);
  assert.equal(m.neonVariantPalm(unit(key,6),{...s,src:'other'},owner),null);
  assert.ok(sign*m.neonVariantActorOffset(unit(key,7),art(key,3),true,1)[0]>0);
  assert.equal(m.neonVariantActorOffset(unit(key,7),art(key,3),false,1),null);
  assert.equal(m.neonVariantActorOffset(unit(key,11),art(key,5),true,1),null);
 });
}
