import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ciliaPickupPalm} from '../src/render/cilia-pickup-presentation.mjs';
const a={id:'cilia',animation:{clip:'pickup',tick:7}},f={frame:3,production:true,src:'./public/assets/animation/cilia-pickup-right.webp'},b={mode:'carried',ownerId:'cilia'};
test('Only the stock t7 ownership and recovery draw the ball into Cilia’s pickup hands',()=>{
 const before=structuredClone({a,f,b});
 assert.deepEqual(ciliaPickupPalm(a,f,b),[54,86]);
 assert.deepEqual(ciliaPickupPalm({...a,animation:{clip:'pickup',tick:8}},{...f,frame:4},b),[57,65]);
 for(const t of [0,6,12])assert.equal(ciliaPickupPalm({...a,animation:{clip:'pickup',tick:t}},f,b),null);
 assert.equal(ciliaPickupPalm(a,f,{...b,mode:'loose'}),null);
 assert.equal(ciliaPickupPalm(a,f,{...b,ownerId:'anna'}),null);
 assert.equal(ciliaPickupPalm({...a,id:'anna'},f,b),null);
 assert.equal(ciliaPickupPalm(a,{...f,production:false},b),null);
 assert.deepEqual({a,f,b},before);
});
