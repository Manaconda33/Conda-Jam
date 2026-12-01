import test from 'node:test';
import assert from 'node:assert/strict';
const impl=await import('../src/render/neon-jumper-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e});
const point=impl.neonJumperPalm??(()=>null),lift=impl.neonJumperOffset??(()=>null);
const sprite=Object.freeze({production:true,src:'./public/assets/animation/alex-shoot-right.webp',frame:4});
const ball=Object.freeze({mode:'carried',ownerId:'alex'});
const unit=(tick,z=2,id='alex')=>({id,z,animation:{clip:'shoot',tick}});
test('Alex jumper can place its held display but never a released or foreign ball',()=>{
 assert.ok(point(unit(12),sprite,ball)?.every(Number.isFinite),'held hand anchor missing');
 assert.equal(point(unit(13),sprite,ball),null);
 assert.equal(point(unit(12),sprite,{...ball,mode:'shot'}),null);
 assert.equal(point(unit(12),sprite,{...ball,ownerId:'anna'}),null);
 assert.equal(point(unit(12,2,'alexithymia'),sprite,ball),null);
 assert.equal(point(unit(12),{...sprite,src:'other'},ball),null);
});
test('actor lift is zero when grounded and Stage cap protects the overhead edge',()=>{
 assert.equal(lift(unit(7,0),sprite,false,{d:1,f:120},1,1,-55),null);
 const classic=lift(unit(13),sprite,false,{d:1,f:120},1,1,-55);
 const stage=lift(unit(13),sprite,true,{d:1,f:98},1,1,-55);
 assert.ok(classic?.[1]<-15);
 assert.ok(stage===null||stage[1]>=-4);
 assert.equal(lift(unit(14,2,'anna'),sprite,false,{d:1,f:98},1,1,-55),null);
});
test('an airborne Alex shot nudges only its own ready marker off the high hand',()=>{
 assert.equal(impl.neonJumperMarker?.({...unit(13),facing:1},200,true),181);
 assert.equal(impl.neonJumperMarker({...unit(13),facing:-1},200,true),219);
 assert.equal(impl.neonJumperMarker({...unit(13,0),facing:1},200,true),200);
 assert.equal(impl.neonJumperMarker({...unit(13,2,'anna'),facing:1},200,true),200);
 assert.equal(impl.neonJumperMarker({...unit(13),facing:1},200,false),200);
});
