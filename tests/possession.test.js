import test from 'node:test';
import assert from 'node:assert/strict';
import {createMatch,commitScore,stepMatch,court} from '../src/core/simulation.js';
import {courtMarkings} from '../src/render/court-geometry.js';
import {JAM_STAGE,projectJamStagePoint,stageHoopGeometry} from '../src/render/jam-stage.js';
import {dragonQueenCarry,dunkClearance,fitRise,flightPhase,inboundBall,manacondaPalm,possessionPan,projectShot,scoreBeat} from '../src/render/possession.js';

test('a long jumper rises and falls within the available space without revealing its result',()=>{
  for(const zoom of [85,100,120]){
    const scale=zoom/100;
    const ball={mode:'shot',z:7.5,vz:1.2,targetZ:2.6};
    let previous=0,apex=Infinity;
    for(let i=0;ball.z>=ball.targetZ&&i<120;i++){
      const phase=flightPhase(ball);
      assert.ok(phase>previous&&phase<=1);
      previous=phase;
      const floorY=projectJamStagePoint({x:100,y:50,zoom})[1];
      const pan=possessionPan(ball,null,floorY,zoom);
      const view={x:220,floorY,pan,scale,rimShift:30,releaseLift:184,releaseShift:24};
      const point=projectShot(Object.freeze({...ball,made:false}),view);
      assert.deepEqual(point,projectShot({...ball,made:true},view));
      const center=point[1]+pan;
      assert.ok(center-JAM_STAGE.ballDiameterPixels/2*scale>=50);
      assert.ok(center<360);
      apex=Math.min(center,apex);
      ball.z+=ball.vz;
      ball.vz-=.026;
    }
    assert.ok(previous>.99&&apex<66);
  }
});

test('both hoops receive the projected arc at the painted rim, including at the closest zoom',()=>{
  for(const end of courtMarkings(court).ends)for(const zoom of [85,100,120]){
    const view={cameraX:end.hoop[0]+end.direction*17,viewDirection:-end.direction,zoom};
    const rim=stageHoopGeometry(end,view);
    const [x,floorY]=projectJamStagePoint({...view,x:end.hoop[0],y:50});
    const rimShift=rim.rimX-x;
    const params={x,floorY,rimShift,scale:zoom/100,pan:0,releaseLift:145};
    const ball={mode:'shot',vz:-1.1,z:2.6,targetZ:2.6};
    assert.deepEqual(projectShot(ball,params),[rim.rimX,rim.rimY]);
    assert.deepEqual(projectShot({...ball,rim:true,z:0},params),[x,floorY]);
  }
});

test('the held power dunk follows its authored cel and releases cleanly',()=>{
  const player={id:'manaconda'},ball={mode:'carried',ownerId:player.id};
  const sprite={production:true,clip:'dunk-power',frame:7};
  assert.deepEqual(manacondaPalm(player,sprite,ball,true),[77,11]);
  assert.notDeepEqual(manacondaPalm(player,{...sprite,frame:8},ball,true),[77,11]);
  assert.equal(manacondaPalm(player,sprite,ball,false),null);
  assert.equal(manacondaPalm(player,sprite,{...ball,mode:'dunk'},true),null);
  assert.equal(manacondaPalm(player,{...sprite,production:false},ball,true),null);
  assert.equal(manacondaPalm({id:'other'},sprite,ball,true),null);
});

test('score display lasts exactly the existing dead-ball interval and cannot advance the inbound',()=>{
  const match=createMatch(),scorer=match.players[0],attemptId='dunk-1';
  Object.assign(match.ball,{mode:'dunk',attemptId,value:2,lastTouch:scorer.id});
  assert.equal(scoreBeat(match),null);
  commitScore(match,{id:attemptId,team:scorer.team,playerId:scorer.id,points:2});
  for(let age=0;age<70;age++){
    const before=structuredClone(match);
    assert.deepEqual(scoreBeat(match),{age,scorer,dunk:true,points:2});
    assert.deepEqual(match,before);
    stepMatch(match,[]);
  }
  assert.equal(scoreBeat(match),null);
  assert.equal(match.ball.mode,'carried');
  assert.equal(match.possession,1);
  assert.deepEqual(match.score,[2,0]);
});

test('maximum zoom leaves room for a raised palm, a high carom and a blocked shot',()=>{
  const zoom=120,scale=zoom/100;
  const floorY=projectJamStagePoint({x:180,y:50,zoom})[1];
  const near=possessionPan({mode:'carried'},null,360,zoom);
  assert.ok(360+near<330);
  const clearance=dunkClearance(floorY,5,zoom);
  assert.ok(floorY+clearance-145*scale>=68);
  const bounce={mode:'shot',targetZ:2.6,z:7.2,rim:true};
  const pan=possessionPan(bounce,null,floorY,zoom);
  const [,y]=projectShot(bounce,{x:320,rimShift:40,pan,scale,floorY});
  assert.ok(y+pan>65);
  assert.equal(fitRise(floorY,12,pan),floorY-12);
  assert.ok(fitRise(175,200,0)>=66);
  assert.ok(fitRise(175,150,0)>fitRise(175,200,0));
});

test('inbound paint bridges long carry offsets in either direction without moving the live ball',()=>{
  for(const direction of [-1,1]){
    const owner=Object.freeze({id:'carrier',x:80,z:0,animation:Object.freeze({clip:'idle-ball'})});
    const ball=Object.freeze({mode:'carried',ownerId:owner.id,x:80+23*direction,z:1.35});
    const match={ball,players:[owner],possessionAge:5,lastEvent:'Inbound!'};
    let offset=1.5;
    for(let possessionAge=1;possessionAge<10;possessionAge++){
      const frame=inboundBall({...match,possessionAge});
      const next=direction*(frame.x-owner.x);
      assert.ok(next>offset&&next-offset<3.5);
      assert.ok(frame.z>1.1&&frame.z<ball.z);
      offset=next;
    }
    assert.ok(23-offset<1);
    for(const change of [{possessionAge:10},{lastEvent:'Tip-off!'},{lastEvent:'Caught!'},
      {players:[]},{players:[{...owner,animation:{clip:'shoot'}}]}]){
      assert.equal(inboundBall({...match,...change}),ball);
    }
    for(const other of [{...ball,mode:'pass'},{...ball,x:80+1.5*direction}]){
      assert.equal(inboundBall({...match,ball:other}),other);
    }
  }
});

test('Dragon Queen gathers within reach on either side and keeps the bounce on the floor',()=>{
  for(const side of [-1,1]){
    const owner={id:'dragon-queen',x:80,z:0,animation:{clip:'idle-ball'}};
    const ball=Object.freeze({mode:'carried',ownerId:owner.id,x:80+24.5*side,z:1.25});
    const match={players:[owner],ball,lastEvent:'Inbound!',possessionAge:5};
    const camera=Object.freeze(inboundBall(match));
    const first={...match,possessionAge:1};
    const midway=dragonQueenCarry(match,camera);
    const held=dragonQueenCarry({...match,possessionAge:23},ball);
    const reach=b=>side*(b.x-owner.x);
    assert.ok(reach(dragonQueenCarry(first,inboundBall(first)))>1.5);
    assert.ok(0<reach(midway)&&reach(midway)<reach(held)&&reach(held)<reach(camera));
    assert.ok(reach(held)>7&&reach(held)<10&&held.z>.7&&held.z<.9);
    assert.ok(held.z<midway.z&&midway.z<1.1);
    for(const clip of ['dribble','dribble-run']){
      const floor={...ball,z:0};
      const moving={...match,players:[{...owner,animation:{clip}}],ball:floor,possessionAge:15};
      assert.equal(dragonQueenCarry(moving,floor).z,0);
    }
    for(const change of [{players:[]},{players:[{...owner,animation:{clip:'pass'}}]},
      {ball:{...ball,mode:'loose'}},{ball:{...ball,ownerId:'manaconda'}}]){
      assert.equal(dragonQueenCarry({...match,...change},camera),camera);
    }
  }
});
