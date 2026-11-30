import assert from 'node:assert/strict';
import test from 'node:test';
import {annaCarryAnchor,placeAnnaCarryAtAnchor} from '../src/render/anna-hand-anchors.mjs';
test('anchors affect only Anna holding the ball in a known authored dunk and never after release',()=>{
 const p={id:'anna',animation:{clip:'dunk-power',tick:14}},s={frame:7,production:true},b=Object.freeze({ownerId:'anna',mode:'carried',x:2,z:1});
 assert.deepEqual(annaCarryAnchor(p,s,b),[58,23]);
 assert.equal(annaCarryAnchor(p,s,{...b,mode:'dunk'}),null);
 assert.equal(annaCarryAnchor(p,s,{...b,ownerId:'myth'}),null);
 assert.equal(annaCarryAnchor({...p,id:'myth'},s,b),null);
 assert.equal(annaCarryAnchor(p,{...s,production:false},b),null);
 assert.equal(annaCarryAnchor({...p,animation:{...p.animation,tick:21}},s,b),null);
 assert.deepEqual(placeAnnaCarryAtAnchor([62,48],{a:2,b:0,c:0,d:2,e:10,f:6}),[26,21]);
 assert.equal(placeAnnaCarryAtAnchor([62,48],{a:0,b:0,c:0,d:2,e:10,f:6}),null);
});
test('two visual pass variants bridge for two ticks, then exactly rejoin original flight',async()=>{
 const {annaPassHandoff}=await import('../src/render/anna-hand-anchors.mjs');
 const ball=Object.freeze({mode:'pass',lastTouch:'anna',targetId:'mate',x:4,y:2,z:1,vx:3});
 for(const clip of ['pass-overhead','pass-behind']){
  const actor={id:'anna',animation:{clip,tick:7}};
  const a=annaPassHandoff([100,50],[80,40],null,actor,ball);
  assert.deepEqual(a.xy,[80,40]);
  actor.animation.tick=8;
  assert.deepEqual(annaPassHandoff([102,52],null,a.state,actor,ball).xy,[90.8,46.4]);
  actor.animation.tick=9;
  assert.deepEqual(annaPassHandoff([104,54],null,a.state,actor,ball).xy,[99.6,51.8]);
  actor.animation.tick=10;
  assert.deepEqual(annaPassHandoff([106,56],null,a.state,actor,ball),{xy:[106,56],state:null});
  actor.animation.tick=8;
  assert.deepEqual(annaPassHandoff([102,52],null,a.state,actor,{...ball,targetId:'other'}),{xy:[102,52],state:null});
  assert.equal(ball.x,4);
 }
});
test('steal draw cues follow the native poke and catch without leaking into whiffs or the roster',async()=>{
 const {annaStealPaintTick}=await import('../src/render/anna-hand-anchors.mjs');
 const actor=Object.freeze({id:'anna',animation:Object.freeze({clip:'steal',tick:0,action:Object.freeze({kind:'catch'})})});
 const loose=Object.freeze({mode:'loose',lastTouch:'anna'});
 const own=Object.freeze({mode:'carried',ownerId:'anna'});
 const at=(tick,kind='catch')=>({...actor,animation:{clip:'steal',tick,action:{kind}}});
 assert.equal(annaStealPaintTick(actor,loose),5);
 assert.equal(annaStealPaintTick(at(5),own),6);
 assert.equal(annaStealPaintTick(at(5,'steal'),own),6);
 for (const [p,b] of [[actor,{...loose,lastTouch:'krios'}],[at(0,'steal'),loose],[at(5,'steal'),{...own,ownerId:'krios'}],[at(1),loose],[at(6),own],[{...actor,id:'myth'},{...loose,lastTouch:'myth'}]]) assert.equal(annaStealPaintTick(p,b),null);
});
