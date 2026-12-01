import test from 'node:test';
import assert from 'node:assert/strict';
import {avekStealPaintTick,avekStealLayer} from '../src/render/avek-steal-presentation.mjs';
const p={id:'avek',x:100,y:50,animation:{clip:'steal',tick:0,action:{kind:'catch'}}};
const loose={mode:'loose',x:102,y:50,lastTouch:'avek'};
test('Avek poke draws on restart; recover only on owned tick 5; no writes',()=>{
 const before=JSON.stringify([p,loose]);
 assert.equal(avekStealPaintTick(p,loose),5);
 assert.equal(avekStealLayer(p,loose,288),true);
 assert.equal(avekStealLayer(p,{...loose,x:110},288),false);
 assert.equal(avekStealLayer(p,loose,0),false);
 assert.equal(avekStealPaintTick({...p,id:'alex'},loose),null);
 const t5={...p,animation:{...p.animation,tick:5}};
 assert.equal(avekStealPaintTick(t5,{mode:'carried',ownerId:'avek'}),6);
 assert.equal(avekStealPaintTick(t5,{mode:'carried',ownerId:'krios'}),null);
 assert.equal(JSON.stringify([p,loose]),before);
});
