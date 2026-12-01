import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dragonQueenLayupPalm} from '../src/render/dragon-queen-layup-presentation.mjs';
const p={id:'dragon-queen',animation:{clip:'layup',tick:8}};
const b={mode:'carried',ownerId:p.id};
const s={production:true,src:'./public/assets/animation/dragon-queen-layup-right.webp',sx:432,sy:0,frame:3};
test('forward high reach changes only the exact native-owner carried draw',()=>{
 assert.deepEqual(dragonQueenLayupPalm(p,s,b),[89.5,27.5]);
 assert.deepEqual(dragonQueenLayupPalm(p,{...s,sy:192},b),[95.5,17.5]);
 assert.equal(dragonQueenLayupPalm(p,s,{...b,mode:'shot'}),null);
 assert.equal(dragonQueenLayupPalm(p,s,{...b,ownerId:'krios'}),null);
 assert.equal(dragonQueenLayupPalm({...p,animation:{...p.animation,tick:10}},s,b),null);
 assert.equal(dragonQueenLayupPalm(p,{...s,sx:0},b),null);
});
test('reverse shoulder release remains at its own anchor, not forward timing',()=>{
 const q={...p,animation:{clip:'layup-reverse',tick:11}};
 const src={...s,src:'./public/assets/animation/dragon-queen-layup-reverse-right.webp',frame:4,sx:0,sy:96};
 assert.deepEqual(dragonQueenLayupPalm(q,src,b),[75.5,37.5]);
 assert.equal(dragonQueenLayupPalm({...q,animation:{...q.animation,tick:12}},src,b),null);
 assert.equal(dragonQueenLayupPalm(q,s,b),null);
});
test('purpose-authored midreach and reverse handoff are keyed to exact alternate source cells',()=>{
 const q={...p,animation:{clip:'layup',tick:7}},t={...s,frame:2,sx:0,sy:384};
 assert.deepEqual(dragonQueenLayupPalm(q,t,b),[89.5,36.5]);
 assert.deepEqual(dragonQueenLayupPalm(q,{...t,sx:144},b),[94.5,28.5]);
 assert.equal(dragonQueenLayupPalm(q,{...t,sx:288},b),null);
 const r={...q,animation:{clip:'layup-reverse',tick:8}},u={...t,frame:3,src:'./public/assets/animation/dragon-queen-layup-reverse-right.webp'};
 assert.deepEqual(dragonQueenLayupPalm(r,u,b),[74.5,23.5]);
 assert.equal(dragonQueenLayupPalm(r,{...u,sx:144},b),null);
});
