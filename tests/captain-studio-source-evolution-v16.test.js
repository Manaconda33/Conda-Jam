import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {assertPullRequestEvolutionScope,exactLiveFindings,V16_POLICY_FILES,V16_REVIEW_BASE} from '../tools/captain-studio/source-evolution-contract-v16.mjs';
const pin=JSON.parse(readFileSync(new URL('../docs/animation-production/E_INDIGO_V16_APPROVED_PINS.json',import.meta.url)));
const exact=pin.blobs, paths=Object.keys(exact), installed={v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v15Installed:true,v16Installed:true}, other='a'.repeat(40);
test('v16 requires installed policy and one exact complete EIndigo-only release',()=>{
 assert.equal(assertPullRequestEvolutionScope(other,paths,exact,installed).eIndigoFull,true);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths,exact,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v15Installed:true}));
 for (const p of ['src/main.js','src/render/animation-sprites.js','src/content/animation-assets.js','public/assets/animation/manifest.json','public/assets/animation/e-indigo-steal-left.webp','public/assets/animation/e-indigo-steal-right.webp'])
  assert.throws(()=>assertPullRequestEvolutionScope(other,paths,{...exact,[p]:other},installed),/unreviewed object/);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths.slice(1),Object.fromEntries(Object.entries(exact).slice(1)),installed),/exact reviewed path set/);
 const path='src/content/animation-ball-tracks.js';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,path],{...exact,[path]:other},installed),/exact reviewed path set/);
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,paths[0]],exact,installed),/exact reviewed path set/);
});
test('v16 bootstrap is standalone and only from the pinned accepted v15 base',()=>{
 const blobs=Object.fromEntries(V16_POLICY_FILES.map(p=>[p,other]));
 assert.equal(assertPullRequestEvolutionScope(V16_REVIEW_BASE,V16_POLICY_FILES,blobs,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v15Installed:true}).verifierMigration,true);
 assert.throws(()=>assertPullRequestEvolutionScope(other,V16_POLICY_FILES,blobs,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v15Installed:true}),/bootstrap pinned/);
 assert.throws(()=>assertPullRequestEvolutionScope(V16_REVIEW_BASE,V16_POLICY_FILES,blobs,installed),/bootstrap pinned/);
 assert.throws(()=>assertPullRequestEvolutionScope(V16_REVIEW_BASE,[...V16_POLICY_FILES,...paths],{...blobs,...exact},{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v15Installed:true}),/standalone/);
});
test('v16 preserves unrelated identities and fails on a missing historical EIndigo row',()=>{
 const history=JSON.parse(readFileSync(new URL('../docs/animation-production/PR17_AUDIT_EXPECTED_SIGNATURES.json',import.meta.url))).signatures;
 const current=exactLiveFindings(history,{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true});
 const live=exactLiveFindings(history,{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true});
 const removed=pin.rows.map(r=>'missing-clip|e-indigo|'+r.direction+'|'+r.clip+'|original-authored');
 assert.deepEqual(current.filter(k=>!live.includes(k)).sort(),removed.sort());
 assert.throws(()=>exactLiveFindings(history.filter(k=>k!==removed[0]),{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true}),/missing historical EIndigo/);
});

test('v16 refuses an unrelated change even with the entire EIndigo art set present',()=>{
 const p='src/content/teams.js';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,p],{...exact,[p]:other},installed),/exact reviewed path set/);
});

test('v16 refuses both mirrored substitution and any unpinned directional addition',()=>{
 const left='public/assets/animation/e-indigo-dunk-power-left.webp', right='public/assets/animation/e-indigo-dunk-power-right.webp';
 assert.notEqual(exact[left],exact[right]);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths,{...exact,[left]:exact[right]},installed),/unreviewed object/);
 assert.equal(pin.rows.filter(r=>r.direction==='left').length,24);
 assert.equal(pin.rows.filter(r=>r.direction==='right').length,24);
});
