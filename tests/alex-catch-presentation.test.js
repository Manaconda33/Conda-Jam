import test from 'node:test';
import assert from 'node:assert/strict';
import {alexCatchPalm,alexDrawCatchPoint,alexJumperPalm,alexJumperOffset,alexMarkerX,alexPassPalm,alexPassPaint,alexDunkPalm,alexLayupPalm,alexLayupOffset,alexStealPaintTick,alexStealLayer} from '../src/render/alex-catch-presentation.mjs';
test('pickup contact is held by Alexithymia only without mutating gameplay',()=>{
 const player=Object.freeze({id:'alexithymia',animation:Object.freeze({clip:'pickup',tick:7})});
 const sprite=Object.freeze({production:true,frame:3});
 const ball=Object.freeze({mode:'carried',ownerId:'alexithymia'});
 assert.deepEqual(alexCatchPalm(player,sprite,ball),[56,79,1]);
 assert.equal(alexCatchPalm(player,sprite,{...ball,mode:'loose'}),null);
 assert.equal(alexCatchPalm(player,sprite,{...ball,ownerId:'anna'}),null);
 assert.equal(alexCatchPalm({...player,id:'anna'},sprite,{...ball,ownerId:'anna'}),null);
 assert.equal(alexCatchPalm(player,{...sprite,production:false},ball),null);
 const at=t=>({...player,animation:{clip:'pickup',tick:t}});
 assert.deepEqual([8,9,10].map(t=>alexCatchPalm(at(t),{...sprite,frame:4},ball)?.[2]),[1,2/3,1/3]);
 assert.equal(alexCatchPalm(at(11),{...sprite,frame:4},ball),null);
 assert.deepEqual(alexDrawCatchPoint(30,40,[80,110,0.5],{a:2,d:2,e:10,f:10}),[32.5,45]);
 assert.deepEqual(alexDrawCatchPoint(30,40,[80,110,0.5],{a:0,d:1,e:0,f:0}),[30,40]);
});
test('receive and rebound choose anatomical palm slots only in the native possession window',()=>{
 const owner=Object.freeze({mode:'carried',ownerId:'alexithymia'});
 const make=(clip,tick)=>Object.freeze({id:'alexithymia',animation:Object.freeze({clip,tick})});
 const draw=frame=>Object.freeze({production:true,frame});
 assert.deepEqual(alexCatchPalm(make('receive',4),draw(2),owner),[58,50,1]);
 assert.deepEqual(alexCatchPalm(make('receive',4),draw(2),owner,true),[58,53,1]);
 assert.equal(alexCatchPalm(make('receive',3),draw(1),owner),null);
 assert.equal(alexCatchPalm(make('receive',8),draw(3),owner),null);
 assert.deepEqual(alexCatchPalm(make('rebound',5),draw(3),owner),[57,29,1]);
 assert.deepEqual(alexCatchPalm(make('rebound',6),draw(3),owner,true),[57,34,1]);
 assert.equal(alexCatchPalm(make('rebound',5),draw(3),{...owner,mode:'loose'}),null);
 assert.equal(alexCatchPalm(make('rebound',10),draw(4),owner),null);
});
test('jumper briefly corrects only actor and carried display, not the released ball or HUD',()=>{
 const player={id:'alexithymia',animation:{clip:'shoot',tick:12},z:2,facing:-1},sprite={production:true,frame:4};
 assert.deepEqual(alexJumperPalm(player,sprite,{mode:'carried',ownerId:'alexithymia'}),[59,8,1]);
 assert.equal(alexJumperPalm(player,sprite,{mode:'shot',lastTouch:'alexithymia'}),null);
 assert.equal(alexJumperPalm({...player,animation:{clip:'shoot',tick:13}},sprite,{mode:'carried',ownerId:'alexithymia'}),null);
 assert.deepEqual(alexJumperOffset(player,sprite,false,{d:1,f:95},1,1,-25),[-8,-25]);
 assert.deepEqual(alexJumperOffset(player,sprite,true,{d:1,f:68},1,1,-25),[-8,-1]);
 assert.equal(alexJumperOffset({...player,id:'anna'},sprite,false,{d:1,f:80},1,1,-25),null);
 assert.equal(alexMarkerX(player,200),219);
});
test('passes draw from an authored palm, converge to stock, and never follow a changed receiver',()=>{
 const actor={id:'alexithymia',animation:{clip:'pass-behind',tick:7}};
 const stone=Object.freeze({mode:'pass',lastTouch:'alexithymia',targetId:'mate'});
 const palm=alexPassPalm(actor,{production:true,frame:3},stone);
 assert.deepEqual(palm,[25,53,1]);
 assert.equal(alexPassPalm(actor,{production:false,frame:3},stone),null);
 const released=alexPassPaint([90,40],[110,45],null,actor,stone);
 assert.deepEqual(released.xy,[110,45]);
 actor.animation.tick=8;
 assert.deepEqual(alexPassPaint([87,40],null,released.state,actor,{...stone,targetId:'other'}),{xy:[87,40],state:null});
 actor.animation.tick=12;
 assert.deepEqual(alexPassPaint([65,50],null,released.state,actor,stone),{xy:[65,50],state:null});
});
test('dunk carry uses only approved Alexithymia assets and stops before the exact native release',()=>{
 const p={id:'alexithymia',animation:{clip:'dunk-power',tick:20}};
 const b={mode:'carried',ownerId:'alexithymia'};
 const atlas={production:true,frame:9,sx:192,sy:288};
 assert.deepEqual(alexDunkPalm(p,atlas,b,false),[58,8,1]);
 assert.deepEqual(alexDunkPalm(p,{...atlas,sy:96},b,true),[66,57,1]);
 assert.equal(alexDunkPalm(p,atlas,{mode:'dunk'}),null);
 assert.equal(alexDunkPalm({...p,animation:{clip:'dunk-power',tick:21}},atlas,b),null);
 assert.equal(alexDunkPalm({...p,animation:{clip:'block',tick:20}},atlas,b),null);
});

test('layup aligns the held display only and actor correction returns to zero before landing',()=>{
 const unit={id:'alexithymia',animation:{clip:'layup',tick:9}},art={production:true,frame:3};
 const ball=Object.freeze({mode:'carried',ownerId:'alexithymia'});
 assert.deepEqual(alexLayupPalm(unit,art,ball),[67,25,1]);
 assert.equal(alexLayupPalm(unit,art,{...ball,mode:'shot'}),null);
 assert.equal(alexLayupPalm({...unit,id:'anna'},art,ball),null);
 assert.deepEqual(alexLayupOffset(unit,art,false,1,1),[0,-7]);
 assert.equal(alexLayupOffset({...unit,animation:{...unit.animation,tick:15}},art,false,1,1),null);
});
test('steal presentation distinguishes the restarted native poke from recovery and unrelated catches',()=>{
 const actor={id:'alexithymia',animation:{clip:'steal',tick:0,action:{kind:'catch'}}},loose={mode:'loose',lastTouch:'alexithymia'};
 assert.equal(alexStealPaintTick(actor,loose),5);
 assert.equal(alexStealPaintTick({...actor,animation:{...actor.animation,tick:1}},loose),null);
 assert.equal(alexStealLayer({...actor,animation:{...actor.animation,tick:1}},loose),true);
 assert.equal(alexStealPaintTick({...actor,animation:{...actor.animation,tick:5}},{mode:'carried',ownerId:'alexithymia'}),6);
 assert.equal(alexStealPaintTick({...actor,id:'anna'},loose),null);
 assert.equal(alexStealLayer(actor,{...loose,lastTouch:'anna'}),false);
});

test('incoming aerial pass does not use held presentation until the real catch',()=>{
 const p={id:'alexithymia',animation:{clip:'alley-oop-reverse',tick:10}},art={production:true,frame:5};
 const ball=Object.freeze({mode:'pass',ownerId:null,aerialTargetId:'alexithymia'});
 assert.equal(alexDunkPalm(p,art,ball),null);
 assert.deepEqual(alexDunkPalm(p,art,{mode:'carried',ownerId:'alexithymia'}),[51,23,1]);
 assert.equal(alexDunkPalm(p,art,{mode:'carried',ownerId:'anna'}),null);
});
