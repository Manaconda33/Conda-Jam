import test from 'node:test';
import assert from 'node:assert/strict';
const m=await import('../src/render/avek-pickup-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e});
const p={id:'avek',animation:{clip:'pickup',tick:7}},s={production:true,src:'./public/assets/animation/avek-pickup-right.webp',frame:3},b={ownerId:'avek',mode:'carried'};
test('Avek carries at low gauntlets at only the native ownership transfer tick',()=>{
 assert.deepEqual(m.avekPickupPalm?.(p,s,b,false),[52,84]);
 assert.deepEqual(m.avekPickupPalm(p,s,b,true),[52,84]);
 for(const tick of [6,8,11])assert.equal(m.avekPickupPalm({...p,animation:{...p.animation,tick}},s,b,false),null);
 assert.equal(m.avekPickupPalm(p,s,{...b,mode:'loose'},false),null);
 assert.equal(m.avekPickupPalm(p,s,{...b,ownerId:'krios'},false),null);
 assert.equal(m.avekPickupPalm({...p,id:'myth'},s,b,false),null);
});
