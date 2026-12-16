import test from 'node:test';
import assert from 'node:assert/strict';
import {updateCameraX,updateReboundView} from '../src/render/camera-tracking.js';

test('camera holds position while action stays inside its dead zone',()=>{
 assert.equal(updateCameraX(100,{x:106,vx:0},1/60),100);
 assert.equal(updateCameraX(100,{x:100,vx:0},1/60),100);
});

test('camera leads moving ball action and eases toward it without a jump',()=>{
 const next=updateCameraX(50,{x:70,vx:8},1/60);
 assert.ok(next>50);
 assert.ok(next<51,'one rendered frame must not teleport the camera');
 assert.ok(next<70,'camera follows smoothly rather than snapping to the target');
});

test('camera remains bounded to the court and clamps invalid zoom values',()=>{
 assert.equal(updateCameraX(-30,{x:-30,vx:-10},1),0);
 assert.equal(updateCameraX(230,{x:230,vx:10},1),200);
 assert.ok(Number.isFinite(updateCameraX(100,{x:180,vx:4},1/60,NaN)));
});

test('camera follow is time based and turnover targets do not snap across court',()=>{
 const oneFrame=updateCameraX(80,{x:130,vx:0},1/60);
 const twoFrames=updateCameraX(oneFrame,{x:130,vx:0},1/60);
 assert.ok(twoFrames>oneFrame);
 assert.ok(oneFrame<81&&twoFrames<82);
 let sixtyHz=80;
 for(let frame=0;frame<6;frame++)sixtyHz=updateCameraX(sixtyHz,{x:130,vx:0},1/60);
 let thirtyHz=80;
 for(let frame=0;frame<3;frame++)thirtyHz=updateCameraX(thirtyHz,{x:130,vx:0},1/30);
 assert.ok(Math.abs(sixtyHz-thirtyHz)<1e-9,'equal elapsed time should produce equal follow distance');
});

test('stage camera focus overrides velocity lead without changing the input ball',()=>{
 const focused=updateCameraX(100,{x:100,cameraFocusX:50,vx:8},1/60);
 assert.ok(focused<100,'the renderer-only focus point is followed');
 assert.equal(updateCameraX(50,{x:100,cameraFocusX:50,vx:8},1/60),50,'the focus target holds still even when the ball has velocity');
 assert.ok(updateCameraX(50,{x:100,cameraFocusX:54,vx:8},.1)>50,'an explicit focus is followed inside the normal dead zone');
});

test('a distant rebound brings a chaser back into view on either end, then settles',()=>{
 for(const side of [-1,1]){
  const players=[136,166,250,400].map(d=>({x:side===1?-d:480+d}));
  const update=(current,ball,dt=1/60)=>updateReboundView(current,ball,players,x=>[x],dt);
  const loose=Object.freeze({mode:'loose'});
  assert.equal(update(null,{mode:'shot'}),null);
  assert.equal(update(null,{mode:'carried',rim:true}),null);
  const first=update(null,{mode:'shot',rim:true});
  assert.ok(first.pull*side>0&&Math.abs(first.pull)<.01);
  assert.ok(Math.abs(update(first,loose).pull-update(null,{mode:'shot',backboard:true},1/30).pull)<1e-12);
  let view=first;
  for(let i=1;i<34;i++)view=update(view,loose);
  const screen=x=>Math.max(0,view.pull)*480+(1-Math.abs(view.pull))*x;
  assert.ok(screen(players[0].x)>55&&screen(players[0].x)<425);
  assert.ok(screen(36)>20&&screen(444)<460);
  players[3].x=240;
  assert.equal(update(null,loose),null);
  for(let i=0;i<90;i++)view=update(view,loose);
  assert.equal(view,null);
 }
});

test('a deep shot can carry the stage camera at flight speed until it eases into the rim',()=>{
 for(const direction of [-1,1])for(const zoom of [100,120]){
  const shot=Object.freeze({mode:'shot',vx:1.25*direction,cameraFocusX:100+40*direction});
  const step=updateCameraX(100,shot,1/60,zoom)-100;
  assert.equal(step,shot.vx);
  assert.equal(updateCameraX(100,shot,1/30,zoom),100+2*step);
  const near=shot.cameraFocusX-direction;
  const settle=(updateCameraX(near,shot,1/60,zoom)-near)*direction;
  assert.ok(settle>0&&settle<.1);
  const normal=updateCameraX(100,{cameraFocusX:shot.cameraFocusX},1/60,zoom);
  for(const change of [{mode:'pass'},{mode:'loose'},{rim:true},{backboard:true},{vx:.5}]){
   assert.equal(updateCameraX(100,{...shot,...change},1/60,zoom),normal);
  }
 }
});
