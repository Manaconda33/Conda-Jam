import test from 'node:test';
import assert from 'node:assert/strict';
import {selectProductionSprite} from '../src/render/animation-sprites.js';
import {indigoHandPalm} from '../src/render/e-indigo-hand-presentation.mjs';
const canonical='./public/assets/animation/e-indigo-pickup-left.webp',embedded='data:image/webp;base64,abcd';
const frames=Array.from({length:5},()=>({x:0,y:0,w:96,h:96}));
const player={id:'e-indigo',captain:true,facing:-1,animation:{clip:'pickup',tick:7}};
test('embedded reviewed sprite keeps its independent canonical source for presentation hand marks',()=>{
 const art={reviewed:true,src:embedded,authoredSource:canonical,frames};art.frames[3]={x:288,y:0,w:96,h:96};
 const manifest={characters:{'e-indigo':{mirrorSafe:false,directions:{left:{pickup:art}}}}};
 const images=new Map([[embedded,{complete:true,naturalWidth:480,naturalHeight:192}]]);
 const actual=selectProductionSprite(player,{manifest,images});
 assert.equal(actual.src,canonical);
 assert.equal(actual.flip,false);
 assert.deepEqual(indigoHandPalm(player,actual,{mode:'carried',ownerId:'e-indigo'}),[32,77]);
});
