import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dragonQueenStealPaintTick,dragonQueenStealPalm,dragonQueenStealFront} from '../src/render/dragon-queen-steal-presentation.mjs';
const p={id:'dragon-queen',animation:{clip:'steal',tick:0,action:{kind:'catch'}}};
const loose={mode:'loose',lastTouch:'dragon-queen'};
test('steal paints native t5 poke without mutating or moving the recovery clock',()=>{
 assert.equal(dragonQueenStealPaintTick(p,loose),5);
 assert.equal(dragonQueenStealPaintTick({...p,animation:{...p.animation,tick:1}},loose),5);
 assert.equal(dragonQueenStealPaintTick({...p,animation:{...p.animation,action:{kind:'steal'}}},loose),null);
 assert.equal(dragonQueenStealPaintTick({...p,id:'dea'},loose),null);
 assert.equal(dragonQueenStealPaintTick(p,{...loose,lastTouch:'dea'}),null);
 assert.equal(p.animation.tick,0);
});
test('owned local t5 gather uses cradling cel, but failed swat remains authored swat',()=>{
 const at5={...p,animation:{...p.animation,tick:5}};
 assert.equal(dragonQueenStealPaintTick(at5,{mode:'carried',ownerId:p.id}),6);
 assert.equal(dragonQueenStealPaintTick(at5,{mode:'carried',ownerId:'krios'}),null);
 assert.equal(dragonQueenStealPaintTick(at5,{mode:'pass',ownerId:null}),null);
});
test('approved gather art is pure owned presentation, never displaces loose poke',()=>{
 const at5={...p,animation:{...p.animation,tick:5}};
 const src={production:true,src:'./public/assets/animation/dragon-queen-steal-right.webp',sx:0,sy:96,frame:4};
 assert.deepEqual(dragonQueenStealPalm(at5,src,{mode:'carried',ownerId:p.id}),[89.5,63.5]);
 assert.equal(dragonQueenStealPalm(at5,src,loose),null);
 assert.equal(dragonQueenStealPalm(at5,{...src,sx:144},{mode:'carried',ownerId:p.id}),null);
});
test('front draw cue only covers the two nearby native poke ticks when the atlas is ready',()=>{
 const a={...p,x:102,y:50},b={...loose,x:103,y:50};
 assert.equal(dragonQueenStealFront(a,b,true),true);
 assert.equal(dragonQueenStealFront(a,b,false),false);
 assert.equal(dragonQueenStealFront(a,{...b,x:110},true),false);
 assert.equal(dragonQueenStealFront({...a,animation:{...a.animation,tick:2}},b,true),false);
 assert.equal(dragonQueenStealFront(a,{...b,mode:'pass'},true),false);
});
