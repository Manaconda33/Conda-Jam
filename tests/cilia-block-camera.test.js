import test from 'node:test';
import assert from 'node:assert/strict';
import {selectProductionSprite} from '../src/render/animation-sprites.js';
const cel=(x,y)=>({x,y,w:96,h:96});
const clip={src:'./public/assets/animation/cilia-block-right.webp',reviewed:true,frames:[cel(0,0),cel(96,0),cel(192,0),cel(288,0)],presentation:{stage:{5:cel(0,96)}}};
const r={directions:{right:{block:clip}},mirrorSafe:true,mirrorReview:{status:'reviewed'}};
const manifest={characters:{cilia:r,krios:r}};
const images=new Map([[clip.src,{complete:true,naturalWidth:384,naturalHeight:192}]]);
const draw=(id,stage)=>selectProductionSprite({id,captain:true,facing:-1,animation:{clip:'block',tick:5}},{stage,manifest,images});
test('Cilia Stage block selects approved camera art and preserves logical frame, facing, and others',()=>{
 assert.equal(draw('cilia',true).sy,96);
 assert.equal(draw('cilia',true).frame,2);
 assert.equal(draw('cilia',true).flip,true);
 assert.equal(draw('cilia',false).sy,0);
 assert.equal(draw('krios',true).sy,0);
});
