import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaLayupPalm} from '../src/render/cilia-layup-presentation.mjs';
const a={id:'cilia',animation:{clip:'layup-reverse',tick:11}},f={frame:4,production:true,src:'./public/assets/animation/cilia-layup-reverse-right.webp'},b={mode:'carried',ownerId:'cilia'};
test('Only Cilia owned layup art before its real release can move the painted ball',()=>{
 assert.ok(ciliaLayupPalm(a,f,b));
 for(const t of [12,13,14])assert.equal(ciliaLayupPalm({...a,animation:{...a.animation,tick:t}},f,b),null);
 assert.equal(ciliaLayupPalm(a,f,{...b,mode:'shot'}),null);
 assert.equal(ciliaLayupPalm(a,f,{...b,ownerId:'krios'}),null);
 assert.equal(ciliaLayupPalm({...a,id:'avek'},f,b),null);
 assert.equal(ciliaLayupPalm(a,{...f,src:'other.webp'},b),null);
});
