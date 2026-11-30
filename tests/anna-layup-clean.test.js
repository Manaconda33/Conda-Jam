import assert from 'node:assert/strict';
import test from 'node:test';
import {annaCarryAnchor,placeAnnaCarryAtAnchor} from '../src/render/anna-hand-anchors.mjs';
test('Anna’s authored lift carries from her palm without changing the release',()=>{
 const actor={id:'anna',animation:{clip:'layup',tick:5}}, sprite={production:true,frame:2};
 const ball=Object.freeze({ownerId:'anna',mode:'carried',x:2,y:3,z:1});
 assert.deepEqual(annaCarryAnchor(actor,sprite,ball),[61,43]);
 assert.equal(annaCarryAnchor(actor,{...sprite,frame:3},ball),null);
 const reverse={...actor,animation:{clip:'layup-reverse',tick:8}};
 assert.deepEqual(annaCarryAnchor(reverse,{...sprite,frame:3},ball),[71,53]);
 assert.equal(annaCarryAnchor(reverse,{...sprite,frame:4},ball),null);
 assert.equal(annaCarryAnchor(actor,sprite,{...ball,mode:'shot'}),null);
 assert.equal(annaCarryAnchor(actor,{...sprite,production:false},ball),null);
 assert.equal(annaCarryAnchor({...actor,id:'myth'},sprite,ball),null);
 assert.deepEqual(placeAnnaCarryAtAnchor([62,48],{a:2,b:0,c:0,d:2,e:10,f:6}),[26,21]);
 assert.equal(ball.z,1);
});
