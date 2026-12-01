import test from 'node:test';
import assert from 'node:assert/strict';
const m=await import('../src/render/neon-steal-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e});
const u=(tick,id='alex',kind='catch')=>({id,x:100,y:50,z:0,animation:{clip:'steal',tick,action:{kind}}});
const loose=Object.freeze({mode:'loose',lastTouch:'alex',x:102,y:50,ownerId:null});
const carry=Object.freeze({mode:'carried',ownerId:'alex'});
test('visually show the poke during the native restart, and a gather only on real possession',()=>{
 assert.equal(m.neonStealPaintTick?.(u(0),loose),5);
 assert.equal(m.neonStealPaintTick(u(1),loose),null);
 assert.equal(m.neonStealPaintTick(u(5),carry),6);
 assert.equal(m.neonStealPaintTick(u(5),{...carry,ownerId:'krios'}),null);
 assert.equal(m.neonStealPaintTick(u(0,'alexithymia'),loose),null);
 assert.equal(m.neonStealPaintTick(u(0,'alex','steal'),loose),null);
});
test('foreground ball is allowed for only the nearby first two loose recovery ticks',()=>{
 assert.equal(m.neonStealLayer?.(u(0),loose,true),true);
 assert.equal(m.neonStealLayer(u(1),loose,true),true);
 assert.equal(m.neonStealLayer(u(2),loose,true),false);
 assert.equal(m.neonStealLayer(u(0),{...loose,x:123},true),false);
 assert.equal(m.neonStealLayer(u(0),{...loose,lastTouch:'anna'},true),false);
 assert.equal(m.neonStealLayer(u(0),loose,false),false);
});
