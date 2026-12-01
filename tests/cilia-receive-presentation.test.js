import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaReceivePalm} from '../src/render/cilia-receive-presentation.mjs';
const a={id:'cilia',animation:{clip:'receive',tick:4}},s={frame:2,production:true,src:'./public/assets/animation/cilia-receive-right.webp'},b={mode:'carried',ownerId:'cilia'};
test('Touches paint only the Cilia-owned ball after the genuine handoff',()=>{
 assert.deepEqual(ciliaReceivePalm(a,s,b),[59,46]);
 assert.equal(ciliaReceivePalm({...a,animation:{clip:'receive',tick:3}},s,b),null);
 assert.equal(ciliaReceivePalm(a,s,{...b,mode:'pass'}),null);
 assert.equal(ciliaReceivePalm(a,s,{...b,ownerId:'krios'}),null);
 assert.equal(ciliaReceivePalm({...a,id:'avek'},s,b),null);
 const r={...a,animation:{clip:'rebound',tick:5}},f={...s,frame:3,src:'./public/assets/animation/cilia-rebound-right.webp'};
 assert.deepEqual(ciliaReceivePalm(r,f,b),[63,31]);
 assert.equal(ciliaReceivePalm({...r,animation:{clip:'rebound',tick:4}},f,{...b,mode:'loose'}),null);
});
