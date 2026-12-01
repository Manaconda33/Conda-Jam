import test from 'node:test';
import assert from 'node:assert/strict';
const impl=await import('../src/render/neon-pickup-presentation.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND') return {};throw e;});
const pick=impl.neonPickupPalm??(()=>null);
const ball=Object.freeze({ownerId:'alex',mode:'carried'});
const at=(tick,id='alex',clip='pickup')=>Object.freeze({id,animation:Object.freeze({clip,tick})});
const sprite=Object.freeze({production:true,src:'./public/assets/animation/alex-pickup-right.webp',frame:3});
test('only Alex’s exact native pickup transfer tick receives a drawn hand contact point',()=>{
 const glove=pick(at(7),sprite,ball);
 assert.ok(glove&&glove.every(Number.isFinite),'missing scoped visual contact');
 for(const [player,art,object] of [[at(6),sprite,ball],[at(8),sprite,ball],[at(7,'alexithymia'),sprite,{...ball,ownerId:'alexithymia'}],[at(7,'alex','receive'),sprite,ball],[at(7),{...sprite,production:false},ball],[at(7),{...sprite,src:'other.webp'},ball],[at(7),{...sprite,frame:4},ball],[at(7),sprite,{...ball,mode:'loose'}],[at(7),sprite,{...ball,ownerId:'anna'}]]){
  assert.equal(pick(player,art,object),null);
 }
});
