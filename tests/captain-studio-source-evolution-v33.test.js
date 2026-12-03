import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {V33_REVIEW_BASE,V33_POLICY_FILES,assertPullRequestEvolutionScope as scope} from '../tools/captain-studio/source-evolution-contract-v33.mjs';
const p=JSON.parse(readFileSync(new URL('../docs/animation-production/QUIRKY_V33_APPROVED_PINS.json',import.meta.url)));
const ok={v32Installed:true,v33Installed:true};const ids=Object.keys(p.blobs);
test('v33 allows only the exact Quirky asset payload after standalone policy',()=>{
 assert.equal(p.rows.length,23);
 assert.equal(p.drawings,241);
 assert.equal(scope(V33_REVIEW_BASE,ids,p.blobs,ok).quirkyFull,true);
 assert.throws(()=>scope(V33_REVIEW_BASE,ids,p.blobs,{...ok,v33Installed:false}));
 for(const k of [ids.find(x=>x.endsWith('quirky-pass-right.webp')),ids.find(x=>x.endsWith('-right.webp'))]){
  const b={...p.blobs};b[k]='b'.repeat(40);
  assert.throws(()=>scope(V33_REVIEW_BASE,ids,b,ok));
  delete b[k];
  assert.throws(()=>scope(V33_REVIEW_BASE,Object.keys(b),b,ok));
 }
 for(const k of ['src/core/simulation.js','src/content/animation-ball-tracks.js','public/assets/animation/quirky-shoot-right.webp']){
  assert.throws(()=>scope(V33_REVIEW_BASE,[...ids,k],{...p.blobs,[k]:'b'.repeat(40)},ok));
 }
});
test('v33 bootstrap is standalone and tied to the pre-reviewed base',()=>{
 const b=Object.fromEntries(V33_POLICY_FILES.map(p=>[p,'a'.repeat(40)])),v={v32Installed:true,v33Installed:false};
 assert.equal(scope(V33_REVIEW_BASE,V33_POLICY_FILES,b,v).verifierMigration,true);
 assert.throws(()=>scope('c'.repeat(40),V33_POLICY_FILES,b,v));
 assert.throws(()=>scope(V33_REVIEW_BASE,[...V33_POLICY_FILES,ids[0]],{...b,[ids[0]]:p.blobs[ids[0]]},v));
 assert.throws(()=>scope(V33_REVIEW_BASE,V33_POLICY_FILES,b,{...v,v33Installed:true}));
});
