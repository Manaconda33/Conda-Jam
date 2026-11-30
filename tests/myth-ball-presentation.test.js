import test from 'node:test';
import assert from 'node:assert/strict';
import {mythHeldBallPresentation, mythContactNudge, settleMythLooseBall} from '../src/render/myth-dunk-scene.mjs';
const base=Object.freeze({mode:'carried',ownerId:'myth',x:103,y:50,z:2});
const myth={id:'myth',x:100,y:50,z:1,facing:1,animation:{clip:'dunk-power',tick:14,action:{kind:'dunk'}}};

test('reviewed hand anchor changes only a disposable drawing point',()=>{
  const shown=mythHeldBallPresentation(base,myth);
  assert.notEqual(shown,base);
  assert.notEqual(shown.z,base.z);
  assert.equal(shown.y,base.y);
  assert.equal(base.z,2);
  const reflected=mythHeldBallPresentation(base,{...myth,facing:-1});
  assert.ok(Math.abs(reflected.x+shown.x-200)<1e-9);
  for(const mode of ['pass','loose','shot','dunk','dead']){
    const flying={...base,mode};
    assert.equal(mythHeldBallPresentation(flying,myth),flying);
  }
  assert.equal(mythHeldBallPresentation(base,{...myth,id:'krios'}),base);
  for(const [clip,tick] of [['layup',10],['dunk-windmill',14],['alley-oop-reverse',12],['alley-oop-power',10],['dunk-power',21]]) {
    assert.equal(mythHeldBallPresentation(base,{...myth,animation:{...myth.animation,clip,tick}}),base,clip);
  }
});

test('Classic rim-contact nudge ramps in and out without changing Stage release or layup',()=>{
  const alt=tick=>mythContactNudge({...myth.animation,tick},false);
  assert.equal(alt(13),null);
  assert.equal(alt(14),null);
  assert.ok(Math.abs(alt(19)[1])<Math.abs(alt(20)[1]));
  assert.ok(Math.abs(alt(20)[1])<Math.abs(alt(21)[1]));
  assert.ok(Math.abs(alt(22)[1])<Math.abs(alt(21)[1]));
  assert.equal(alt(26),null);
  assert.equal(mythContactNudge({...myth.animation,tick:21},true),null);
  assert.equal(mythContactNudge({...myth.animation,tick:21,clip:'layup'},false),null);
});

test('real knock-loose catches up in bounded steps; multiple draws do not advance time',()=>{
  let state=settleMythLooseBall(null,[0,0],5,1,true,false);
  const target=[85,0];
  for(let i=2;i<=6;i++){
    const prev=state;
    state=settleMythLooseBall(state,target,5,i,false,true);
    assert.ok(Math.hypot(state.point[0]-prev.point[0],state.point[1]-prev.point[1])<=17.5);
    assert.deepEqual(settleMythLooseBall(state,target,5,i,false,true).point,state.point);
  }
  assert.deepEqual(state.point,target);
  assert.equal(state.active,false);
  assert.deepEqual(settleMythLooseBall(state,[86,0],5,7,false,true).point,[86,0]);
});
