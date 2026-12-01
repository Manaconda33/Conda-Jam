import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaDunkPalm} from '../src/render/cilia-dunk-presentation.mjs';
const a={id:'cilia',animation:{clip:'dunk-power',tick:10}}, f={frame:5,production:true,src:'./public/assets/animation/cilia-dunk-power-right.webp'},b={mode:'carried',ownerId:'cilia'};
test('Cilia owned presentation only; no effect on physical lobs, release, other athletes or source fallback',()=>{
 assert.ok(ciliaDunkPalm(a,f,b));
 const before=structuredClone({a,f,b});ciliaDunkPalm(a,f,b);assert.deepEqual({a,f,b},before);
 for(const t of [21,22,30])assert.equal(ciliaDunkPalm({...a,animation:{...a.animation,tick:t}},f,b),null);
 for(const mode of ['pass','loose','dunk'])assert.equal(ciliaDunkPalm(a,f,{...b,mode}),null);
 assert.equal(ciliaDunkPalm(a,f,{...b,ownerId:'krios'}),null);
 assert.equal(ciliaDunkPalm({...a,id:'avek'},f,b),null);
 assert.equal(ciliaDunkPalm(a,{...f,production:false},b),null);
 assert.equal(ciliaDunkPalm(a,{...f,src:'./public/assets/animation/cilia-dunk-windmill-right.webp'},b),null);
});
