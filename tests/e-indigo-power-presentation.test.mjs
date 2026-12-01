import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoPowerPalm} from '../src/render/e-indigo-power-presentation.mjs';
const p=(t,d=1)=>({id:'e-indigo',facing:d,animation:{clip:'dunk-power',tick:t}});
const r=(frame,sx,sy,dir='right')=>({clip:'dunk-power',frame,sx,sy,production:true,libraryId:'e-indigo',flip:false,src:'./public/assets/animation/e-indigo-dunk-power-'+dir+'.webp'});
const b={mode:'carried',ownerId:'e-indigo'};
test('fits only the owned power dunk, never the actual rim release or other actors',()=>{
 assert.deepEqual(indigoPowerPalm(p(20),r(9,0,288),b,false),[57,8]);
 assert.deepEqual(indigoPowerPalm(p(20,-1),r(9,96,288,'left'),b,true),[19,43]);
 assert.equal(indigoPowerPalm(p(21),r(10,0,288),b,false),null);
 assert.equal(indigoPowerPalm(p(20),r(9,0,288),{...b,mode:'dunk'},false),null);
 assert.equal(indigoPowerPalm(p(20),{...r(9,0,288),flip:true},b,false),null);
 assert.equal(indigoPowerPalm({...p(20),id:'krios'},r(9,0,288),b,false),null);
});
