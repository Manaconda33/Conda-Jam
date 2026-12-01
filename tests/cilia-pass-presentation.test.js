import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaPassPalm,ciliaPassLayer} from '../src/render/cilia-pass-presentation.mjs';
const a={id:'cilia',animation:{clip:'pass-behind',tick:6}},s={frame:2,production:true,src:'./public/assets/animation/cilia-pass-behind-right.webp'},b={mode:'carried',ownerId:'cilia'};
test('Cilia pass markers honor only held ball and the late visual handoff',()=>{
 assert.deepEqual(ciliaPassPalm(a,s,b),[21,43]);
 for(const mode of ['pass','loose','dunk','shot'])assert.equal(ciliaPassPalm(a,s,{...b,mode}),null);
 assert.equal(ciliaPassPalm({...a,animation:{...a.animation,tick:7}},s,b),null);
 assert.equal(ciliaPassPalm(a,s,{...b,ownerId:'krios'}),null);
 assert.equal(ciliaPassPalm({...a,id:'avek'},s,b),null);
 assert.equal(ciliaPassPalm(a,{...s,production:false},b),null);
});
test('The paint layer only raises an authored Cilia release on its native pass tick',()=>{
 const n={...a,animation:{...a.animation,tick:7}},l={mode:'pass',lastTouch:'cilia'};
 assert.equal(ciliaPassLayer(n,l,true),true);
 assert.equal(ciliaPassLayer(a,l,true),false);
 assert.equal(ciliaPassLayer(n,l,false),false);
 assert.equal(ciliaPassLayer(n,{...l,lastTouch:'avek'},true),false);
 assert.equal(ciliaPassLayer({...n,id:'avek'},l,true),false);
});
