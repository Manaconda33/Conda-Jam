import test from 'node:test';
import assert from 'node:assert/strict';
import {selectProductionSprite} from '../src/render/animation-sprites.js';
const cel=(x,y)=>({x,y,w:96,h:96});
const clip={src:'./public/assets/animation/avek-receive-right.webp',reviewed:true,frames:[cel(0,0),cel(96,0),cel(192,0),cel(288,0)],presentation:{stage:{4:cel(192,96)}}};
const r={directions:{right:{receive:clip}},mirrorSafe:true,mirrorReview:{status:'reviewed'}};
const manifest={characters:{avek:r,krios:r}};
const images=new Map([[clip.src,{complete:true,naturalWidth:384,naturalHeight:192}]]);
const draw=(id,stage)=>selectProductionSprite({id,captain:true,facing:-1,animation:{clip:'receive',tick:4}},{stage,manifest,images});
test('Avek Stage receive selects approved camera art and preserves logical frame, facing, and others',()=>{
 assert.equal(draw('avek',true).sy,96);
 assert.equal(draw('avek',true).frame,2);
 assert.equal(draw('avek',true).flip,true);
 assert.equal(draw('avek',false).sy,0);
 assert.equal(draw('krios',true).sy,0);
});
