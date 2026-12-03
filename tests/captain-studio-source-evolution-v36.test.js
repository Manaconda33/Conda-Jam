import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {V36_POLICY_FILES,V36_REVIEW_BASE,assertPullRequestEvolutionScope as scope} from '../tools/captain-studio/source-evolution-contract-v36.mjs';
const pin=JSON.parse(readFileSync(new URL('../docs/animation-production/KRIOS_VISUAL_V36_APPROVED_PINS.json',import.meta.url)));
const after=Object.fromEntries(Object.entries(pin.blobs).map(([p,o])=>[p,o.after]));
const before=Object.fromEntries(Object.entries(pin.blobs).map(([p,o])=>[p,o.before]));
const runtime=Object.keys(after), installed={v35Installed:true,v36Installed:true};
test('accepts only exact reviewed visual replacements and exact predecessor objects',()=>{
  assert.equal(scope(V36_REVIEW_BASE,runtime,after,installed,before).kriosVisualQa,true);
  for(const p of runtime){
    const altered={...after,[p]:'b'.repeat(40)};
    assert.throws(()=>scope(V36_REVIEW_BASE,runtime,altered,installed,before));
    assert.throws(()=>scope(V36_REVIEW_BASE,runtime,after,installed,{...before,[p]:'c'.repeat(40)}));
    const missing={...after}; delete missing[p];
    assert.throws(()=>scope(V36_REVIEW_BASE,Object.keys(missing),missing,installed,before));
  }
  const gameplay='src/core/simulation.js';
  assert.throws(()=>scope(V36_REVIEW_BASE,[...runtime,gameplay],{...after,[gameplay]:'a'.repeat(40)},installed,before));
  assert.throws(()=>scope(V36_REVIEW_BASE,runtime,after,{...installed,v36Installed:false},before));
});
test('accepts bootstrap only by itself and only on the exact reviewed release',()=>{
 const policy=Object.fromEntries(V36_POLICY_FILES.map(p=>[p,'a'.repeat(40)]));
 const installing={...installed,v36Installed:false};
 assert.equal(scope(V36_REVIEW_BASE,V36_POLICY_FILES,policy,installing).verifierMigration,true);
 assert.throws(()=>scope('c'.repeat(40),V36_POLICY_FILES,policy,installing));
 assert.throws(()=>scope(V36_REVIEW_BASE,V36_POLICY_FILES,policy,installed));
 assert.throws(()=>scope(V36_REVIEW_BASE,[...V36_POLICY_FILES,...runtime],{...policy,...after},installing,before));
});
