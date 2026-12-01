import {test} from 'node:test';
import assert from 'node:assert/strict';
import {indigoJumperOffset,indigoJumperPalm,indigoJumperMarker} from '../src/render/e-indigo-jumper-presentation.mjs';
const player=(facing=1,tick=7,z=1)=>Object.freeze({id:'e-indigo',facing,z,animation:Object.freeze({clip:'shoot',tick})});
const sprite=(facing=1,frame=2)=>Object.freeze({production:true,libraryId:'e-indigo',src:'./public/assets/animation/e-indigo-shoot-'+(facing>0?'right':'left')+'.webp',clip:'shoot',flip:false,frame});
const ball=Object.freeze({mode:'carried',ownerId:'e-indigo',x:20,y:56,z:3});
test('explicit own real cel, independently selected for the visible facing',()=>{
 for(const f of [-1,1]){
  const p=player(f),s=sprite(f);
  assert.ok(indigoJumperPalm(p,s,ball));
  for(const bad of [{...s,flip:true},{...s,production:false},{...s,libraryId:'krios'},sprite(-f),{...s,src:'./not-authored.webp'},{...s,clip:'idle'}]){
   assert.equal(indigoJumperPalm(p,bad,ball),null);
   assert.equal(indigoJumperOffset(p,bad,false,1,1),null);
  }
  assert.equal(indigoJumperPalm({...p,id:'krios'},s,ball),null);
  assert.equal(indigoJumperPalm({...p,facing:0},s,ball),null);
 }
});
test('allow visual carry only for owned stock shoot with an explicit held cel, never loose, flight, or release',()=>{
 const p=player(),s=sprite();
 for(const b of [undefined,{...ball,mode:'shot'},{...ball,mode:'loose'},{...ball,ownerId:'krios'}]) assert.equal(indigoJumperPalm(p,s,b),null);
 for(const t of [-1,13,14,20,Infinity,NaN])assert.equal(indigoJumperPalm(player(1,t),s,ball),null);
 assert.equal(indigoJumperPalm(p,sprite(1,6),ball),null);
 assert.ok(indigoJumperPalm(player(1,12),sprite(1,4),ball));
});
test('bounded lens-dependent art elevation is proportional to native rise and returns to zero on landing',()=>{
 for(const f of [-1,1]){
  const s=sprite(f);
  for(const stage of [false,true]){
   const full=indigoJumperOffset(player(f,13,2),s,stage,1,1);
   assert.ok(full[1]<0);
   assert.deepEqual(indigoJumperOffset(player(f,11,1),s,stage,1,1),full.map(v=>v/2));
   assert.deepEqual(indigoJumperOffset(player(f,13,3),s,stage,1,1),full);
   assert.equal(indigoJumperOffset(player(f,20,0),s,stage,1,1),null);
   assert.equal(indigoJumperOffset(player(f,9,Infinity),s,stage,1,1),null);
   assert.equal(indigoJumperOffset(player(f,9,1),s,stage,0,1),null);
   assert.equal(indigoJumperOffset(player(f,9,1),s,stage,1,Infinity),null);
  }
  assert.notDeepEqual(indigoJumperOffset(player(f,13,2),s,false,1,1),indigoJumperOffset(player(f,13,2),s,true,1,1));
 }
});
test('dedicated early lift anchors require the authored bridge source rect and native sample',()=>{
 for(const dir of [-1,1]){
  const seven=sprite(dir,2),eight=sprite(dir,3);
  for(const [t,s,x] of [[7,seven,0],[8,eight,96]]){
   const p=player(dir,t);
   assert.notDeepEqual(indigoJumperPalm(p,{...s,sx:x,sy:192},ball),indigoJumperPalm(p,{...s,sx:x,sy:0},ball));
   assert.equal(indigoJumperPalm(p,{...s,sx:x+192,sy:192},ball),null);
   assert.equal(indigoJumperPalm(player(dir,12),{...s,sx:x,sy:192},ball),null);
  }
 }
});
test('the badge moves away from the visible release arm only with the native facing atlas ready in an airborne shot',()=>{
 for(const f of [-1,1]){
  const p=player(f,10,1);
  assert.equal(indigoJumperMarker(p,100,true),100-f*20);
  assert.equal(indigoJumperMarker(p,100,false),100);
  assert.equal(indigoJumperMarker({...p,z:0},100,true),100);
  assert.equal(indigoJumperMarker({...p,id:'krios'},100,true),100);
 }
});
