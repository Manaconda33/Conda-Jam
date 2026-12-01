import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoVariantPassPalm} from '../src/render/e-indigo-variant-pass-presentation.mjs';
const p=(clip,tick)=>({id:'e-indigo',facing:1,animation:{clip,tick}});
const s=(clip,frame)=>({clip,production:true,libraryId:'e-indigo',flip:false,sx:frame*96,sy:0,frame,src:'./public/assets/animation/e-indigo-'+clip+'-right.webp'});
const b={mode:'carried',ownerId:'e-indigo'};
test('both pass carry paths are exact directional paint; no shot/flight or false actor',()=>{
 const a='pass-overhead',z='pass-behind';
 assert.deepEqual(indigoVariantPassPalm(p(a,6),{...s(a,2),sx:0,sy:96},b),[67,20]);
 assert.deepEqual(indigoVariantPassPalm(p(z,4),s(z,2),b),[37,49]);
 assert.equal(indigoVariantPassPalm(p(a,7),s(a,3),b),null);
 assert.equal(indigoVariantPassPalm(p(z,6),s(z,2),{...b,mode:'pass'}),null);
 assert.equal(indigoVariantPassPalm(p(z,6),{...s(z,2),flip:true},b),null);
 assert.equal(indigoVariantPassPalm({...p(z,6),id:'myth'},s(z,2),b),null);
});
