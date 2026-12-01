import test from 'node:test';
import assert from 'node:assert/strict';
import {avekLayupPalm} from '../src/render/avek-layup-presentation.mjs';
for(const [clip,tick,frame] of [['layup',10,3],['layup-reverse',12,4]])test(clip+' paint is owned-only and never alters flight',()=>{
 const p={id:'avek',animation:{clip,tick:tick-1}},s={production:true,frame,src:'./public/assets/animation/avek-'+clip+'-right.webp'},b={mode:'carried',ownerId:'avek'};
 assert.ok(avekLayupPalm(p,s,b)?.every(Number.isFinite));
 assert.equal(avekLayupPalm({...p,animation:{clip,tick}},s,b),null);
 assert.equal(avekLayupPalm(p,s,{...b,mode:'shot',ownerId:null}),null);
 assert.equal(avekLayupPalm({...p,id:'alex'},s,b),null);
});
