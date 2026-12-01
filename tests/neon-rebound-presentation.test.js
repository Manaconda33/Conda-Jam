import test from 'node:test';
import assert from 'node:assert/strict';
const impl=await import('../src/render/neon-rebound-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND') return {};throw e;});
const mark=impl.neonReboundPalm??(()=>null);
const art=Object.freeze({production:true,src:'./public/assets/animation/alex-rebound-right.webp',frame:3});
const ball=Object.freeze({mode:'carried',ownerId:'alex'});
const unit=(tick,id='alex',clip='rebound')=>Object.freeze({id,animation:Object.freeze({clip,tick})});
test('the drawn ball stays in Alex’s high hands for only the two native possession ticks',()=>{
 const point=mark(unit(5),art,ball);
 assert.ok(point&&point.every(Number.isFinite),'rebound glove contact missing');
 assert.deepEqual(mark(unit(6),art,ball),point);
 for(const [a,s,b] of [[unit(4),art,ball],[unit(7),art,ball],[unit(5,'anna'),art,{...ball,ownerId:'anna'}],[unit(5,'alex','pickup'),art,ball],[unit(5),{...art,frame:2},ball],[unit(5),{...art,src:'other'},ball],[unit(5),art,{...ball,mode:'loose'}],[unit(5),art,{...ball,ownerId:'anna'}]])assert.equal(mark(a,s,b),null);
});
test('the incoming rebound is visible at its unmodified point only on the final pre-contact tick',()=>{
 const player={...unit(4),x:100,y:52,z:0};
 const descending=Object.freeze({mode:'loose',ownerId:null,x:102.4,y:52.2,z:1.79,vz:-.21});
 assert.equal(impl.neonReboundLayer?.(player,descending,true),true);
 for(const variant of [{...descending,x:114},{...descending,y:65},{...descending,vz:.21},{...descending,z:.11},{...descending,z:5},{...descending,mode:'pass'}])assert.equal(impl.neonReboundLayer(player,variant,true),false);
 assert.equal(impl.neonReboundLayer({...player,id:'anna'},descending,true),false);
 assert.equal(impl.neonReboundLayer(player,descending,false),false);
});
