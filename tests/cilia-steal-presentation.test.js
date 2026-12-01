import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaStealPaintTick,ciliaStealLayer} from '../src/render/cilia-steal-presentation.mjs';
const p={id:'cilia',x:10,y:20,animation:{clip:'steal',tick:0,action:{kind:'catch'}}};
const b={x:12,y:20,mode:'loose',lastTouch:'cilia'};
test('Show the swat when the draw tick restarts; preserve simulation and ownership',()=>{
 const before=structuredClone({p,b});
 assert.equal(ciliaStealPaintTick(p,b),5);
 assert.deepEqual({p,b},before);
 assert.equal(ciliaStealPaintTick({...p,id:'avek'},b),null);
 assert.equal(ciliaStealPaintTick(p,{...b,lastTouch:'krios'}),null);
 assert.equal(ciliaStealPaintTick({...p,animation:{...p.animation,tick:5}},{...b,mode:'carried',ownerId:'cilia'}),6);
});
test('Nearby loose ball layers in front only across the intended two recovery ticks',()=>{
 assert.equal(ciliaStealLayer(p,b,true),true);
 assert.equal(ciliaStealLayer(p,b,false),false);
 assert.equal(ciliaStealLayer(p,{...b,x:25},true),false);
 assert.equal(ciliaStealLayer({...p,animation:{...p.animation,tick:1}},b,true),true);
 assert.equal(ciliaStealLayer({...p,animation:{...p.animation,tick:2}},b,true),false);
});
