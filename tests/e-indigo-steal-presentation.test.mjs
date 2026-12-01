import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoStealPaintTick,indigoStealFront,indigoStealPalm} from '../src/render/e-indigo-steal-presentation.mjs';
const p=t=>({id:'e-indigo',name:'E. Indigo',facing:1,animation:{clip:'steal',tick:t}});
const poke={mode:'loose',lastTouch:'e-indigo',ownerId:null};
const carry={mode:'carried',lastTouch:'e-indigo',ownerId:'e-indigo'};
test('uses the native poke and ownership cues without moving either native clock or ball',()=>{
 const actor=Object.freeze(p(0)); Object.freeze(actor.animation);
 assert.equal(indigoStealPaintTick(actor,poke,'E. Indigo pokes it loose!'),5);
 assert.equal(actor.animation.tick,0);
 assert.equal(indigoStealPaintTick(p(1),poke,'E. Indigo pokes it loose!'),5);
 assert.equal(indigoStealPaintTick(p(2),poke,'E. Indigo pokes it loose!'),null);
 assert.equal(indigoStealPaintTick(p(0),poke,'Tip-off!'),null);
 assert.equal(indigoStealPaintTick(p(5),carry,'E. Indigo catches it'),6);
 assert.equal(indigoStealPaintTick(p(5),carry,'E. Indigo grabs the ball'),6);
 assert.equal(indigoStealPaintTick(p(5),{...carry,ownerId:'krios'},'E. Indigo catches it'),null);
 assert.equal(indigoStealFront(actor,poke,'E. Indigo pokes it loose!',true),true);
 assert.equal(indigoStealFront(actor,poke,'E. Indigo pokes it loose!',false),false);
});
const sprite={clip:'steal',production:true,libraryId:'e-indigo',flip:false,src:'./public/assets/animation/e-indigo-steal-right.webp',frame:4,sx:0,sy:96};
test('only the independently mounted two-handed gather paints the owned ball',()=>{
 assert.deepEqual(indigoStealPalm(p(5),sprite,carry),[58,44]);
 assert.equal(indigoStealPalm(p(5),sprite,poke),null);
 assert.equal(indigoStealPalm(p(5),{...sprite,flip:true},carry),null);
});
