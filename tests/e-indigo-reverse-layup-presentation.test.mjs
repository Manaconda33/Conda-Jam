import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoReverseLayupPalm as f} from '../src/render/e-indigo-reverse-layup-presentation.mjs';
const p={id:'e-indigo',facing:1,animation:{clip:'layup-reverse',tick:11}};
const s={clip:'layup-reverse',production:true,libraryId:'e-indigo',flip:false,frame:4,sx:0,sy:96,src:'./public/assets/animation/e-indigo-layup-reverse-right.webp'};
const b={mode:'carried',ownerId:'e-indigo'};
test('reverse hand transfer is owned, directional, scoped to authored art and ends before release',()=>{
 assert.deepEqual(f(p,s,b),[53,28]);
 assert.equal(f({...p,animation:{...p.animation,tick:12}},s,b),null);
 assert.equal(f(p,{...s,frame:5},b),null);
 assert.equal(f({...p,facing:-1},s,b),null);
 assert.equal(f(p,{...s,flip:true},b),null);
 assert.equal(f(p,s,{...b,mode:'shot'}),null);
});
