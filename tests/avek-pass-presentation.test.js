import test from 'node:test';
import assert from 'node:assert/strict';
import {avekPassPalm,avekPassLayer} from '../src/render/avek-pass-presentation.mjs';
for(const [clip,tick] of [['pass',5],['pass-overhead',7],['pass-behind',7]])test(clip+' uses only Avek’s held presentation or exact first-flight layer',()=>{
 const p={id:'avek',animation:{clip,tick}}, held={mode:'carried',ownerId:'avek'},flight={mode:'pass',lastTouch:'avek'},s={production:true,frame:2,src:'./public/assets/animation/avek-'+clip+'-right.webp'};
 assert.ok(avekPassPalm({...p,animation:{clip,tick:tick-1}},s,held)?.every(Number.isFinite));
 assert.equal(avekPassPalm(p,s,held),null); assert.equal(avekPassPalm(p,s,flight),null);
 assert.equal(avekPassLayer(p,flight,288),true);assert.equal(avekPassLayer(p,held,288),false);
 for(const n of [tick-1,tick+1])assert.equal(avekPassLayer({...p,animation:{clip,tick:n}},flight,288),false);
 assert.equal(avekPassLayer({...p,id:'alex'},flight,288),false);assert.equal(avekPassLayer(p,flight,0),false);
});
