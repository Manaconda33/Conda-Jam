import assert from 'node:assert/strict';
import {test} from 'node:test';
import {colossusJumperPalm,colossusJumperOffset,colossusJumperMarker} from '../src/render/colossus-jumper-presentation.mjs';
const a={id:'colossus',animation:{clip:'shoot',tick:12},z:2,facing:1};
const s={frame:4,production:true,src:'./public/assets/animation/colossus-shoot-right.webp'};
const b={mode:'carried',ownerId:'colossus'};
test('Colossus owns only her drawn ball before native release',()=>{
 assert.deepEqual(colossusJumperPalm(a,s,b),[58,12]);
 assert.equal(colossusJumperPalm({...a,animation:{clip:'shoot',tick:13}},s,b),null);
 assert.equal(colossusJumperPalm(a,s,{...b,mode:'shot'}),null);
 assert.equal(colossusJumperPalm(a,s,{...b,ownerId:'cilia'}),null);
 assert.equal(colossusJumperPalm({...a,id:'cilia'},s,b),null);
 assert.equal(colossusJumperPalm(a,{...s,src:'other.webp'},b),null);
});
test('Actor and player marker alignment only scopes planned Colossus aerial art',()=>{
 assert.deepEqual(colossusJumperOffset(a,s,false,1,1),[-8,-4]);
 assert.deepEqual(colossusJumperOffset(a,s,true,1,1),[-6,-25]);
 assert.equal(colossusJumperOffset({...a,z:0},s,true,1,1),null);
 assert.equal(colossusJumperOffset(a,{...s,production:false},true,1,1),null);
 assert.equal(colossusJumperMarker(a,120,true),101);
 assert.equal(colossusJumperMarker(a,120,false),120);
});
