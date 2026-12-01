import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoDunkVariantPalm as fit} from '../src/render/e-indigo-dunk-variants-presentation.mjs';
const p={id:'e-indigo',facing:1,animation:{clip:'dunk-reverse',tick:20}};
const a={clip:'dunk-reverse',production:true,libraryId:'e-indigo',flip:false,frame:9,sx:96,sy:288,src:'./public/assets/animation/e-indigo-dunk-reverse-right.webp'};
const b={mode:'carried',ownerId:'e-indigo'};
test('authored dunk carry excludes release and all other actor/state/direction combinations',()=>{
 assert.ok(Array.isArray(fit(p,a,b,true)));
 assert.equal(fit(p,a,b,false),null);
 assert.equal(fit({...p,facing:-1},a,b,true),null);
 assert.equal(fit(p,a,{...b,mode:'dunk'},true),null);
 assert.equal(fit(p,{...a,flip:true},b,true),null);
 assert.equal(fit({...p,animation:{...p.animation,tick:21}},a,b,true),null);
});
