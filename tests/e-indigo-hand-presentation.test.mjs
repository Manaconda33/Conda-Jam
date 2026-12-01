import test from 'node:test';
import assert from 'node:assert/strict';
import {indigoHandPalm} from '../src/render/e-indigo-hand-presentation.mjs';
const ball={mode:'carried',ownerId:'e-indigo'};
const p=(clip,tick,facing=1)=>({id:'e-indigo',facing,animation:{clip,tick}});
const s=(clip,frame,sx,sy=0,dir='right')=>({clip,frame,sx,sy,production:true,libraryId:'e-indigo',flip:false,src:'./public/assets/animation/e-indigo-'+clip+'-'+dir+'.webp'});
test('palm paint is only used after authentic native ownership and only on an exact reviewed facing',()=>{
 let q=p('receive',4),a=s('receive',2,192);
 assert.deepEqual(indigoHandPalm(q,a,ball),[66,42]);
 for(const b of [{...ball,mode:'pass'},{...ball,mode:'loose'},{...ball,ownerId:'krios'}]) assert.equal(indigoHandPalm(q,a,b),null);
 for(const alt of [{...a,flip:true},{...a,production:false},{...a,libraryId:'krios'},{...a,sx:0},{...a,src:a.src.replace('-right','-left')}]) assert.equal(indigoHandPalm(q,alt,ball),null);
 assert.equal(indigoHandPalm({...q,id:'krios'},a,ball),null);
 assert.equal(indigoHandPalm(p('receive',3),a,ball),null);
 assert.equal(indigoHandPalm(p('receive',8),a,ball),null);
 assert.deepEqual(indigoHandPalm(p('receive',4,-1),s('receive',2,192,0,'left'),ball),[34,42]);
});
test('pickup gather and recovery follow the authored bridge only at the expected native ticks',()=>{
 assert.equal(indigoHandPalm(p('pickup',6),s('pickup',2,0,96),ball),null);
 assert.deepEqual(indigoHandPalm(p('pickup',7),s('pickup',3,288),ball),[60,81]);
 assert.deepEqual(indigoHandPalm(p('pickup',8),s('pickup',4,192,96),ball),[58,68]);
 assert.equal(indigoHandPalm(p('pickup',8),s('pickup',4,384),ball),null);
 assert.deepEqual(indigoHandPalm(p('pickup',10,-1),s('pickup',4,384,0,'left'),ball),[46,58]);
 assert.equal(indigoHandPalm(p('pickup',12),s('pickup',4,384),ball),null);
});
