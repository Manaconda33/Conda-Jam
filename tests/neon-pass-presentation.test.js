import test from 'node:test';
import assert from 'node:assert/strict';
const impl=await import('../src/render/neon-pass-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e;});
const layer=impl.neonChestPassDrawAbove??(()=>false);
const a=Object.freeze({id:'alex',animation:Object.freeze({clip:'pass',tick:5})});
const b=Object.freeze({mode:'pass',ownerId:null,lastTouch:'alex'});
test('Alex’s chest pass is shown in front on only its native release tick',()=>{
 assert.equal(layer(a,b,true),true);
 for(const [p,v,art] of [[a,b,false],[a,{...b,mode:'carried'},true],[a,{...b,ownerId:'alex'},true],[a,{...b,lastTouch:'anna'},true],[{...a,id:'anna'},b,true],[{...a,animation:{clip:'pass',tick:6}},b,true],[{...a,animation:{clip:'pass-overhead',tick:7}},b,true]])assert.equal(layer(p,v,art),false);
});
