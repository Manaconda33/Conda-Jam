import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoLayupPalm} from '../src/render/e-indigo-layup-presentation.mjs';
const actor={id:'e-indigo',facing:1,animation:{clip:'layup',tick:9}};
const sprite={clip:'layup',production:true,libraryId:'e-indigo',flip:false,src:'./public/assets/animation/e-indigo-layup-right.webp',frame:3,sx:288,sy:0};
const b={mode:'carried',ownerId:'e-indigo'};
test('forward layup mirrors neither art nor stock release and remaps only a carried ball',()=>{
 assert.deepEqual(indigoLayupPalm(actor,sprite,b),[67,23]);
 assert.equal(indigoLayupPalm({...actor,animation:{...actor.animation,tick:10}},sprite,b),null);
 assert.equal(indigoLayupPalm(actor,sprite,{...b,mode:'shot'}),null);
 assert.equal(indigoLayupPalm(actor,sprite,{...b,ownerId:'krios'}),null);
 assert.equal(indigoLayupPalm({...actor,facing:-1},sprite,b),null);
 assert.equal(indigoLayupPalm(actor,{...sprite,flip:true},b),null);
 assert.equal(indigoLayupPalm(actor,{...sprite,sx:192},b),null);
});
