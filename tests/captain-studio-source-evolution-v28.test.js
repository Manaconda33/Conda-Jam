import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {assertPullRequestEvolutionScope,exactLiveFindings,V28_POLICY_FILES,V28_REVIEW_BASE} from '../tools/captain-studio/source-evolution-contract-v28.mjs';
const pin=JSON.parse(readFileSync(new URL('../docs/animation-production/SUGA_V28_APPROVED_PINS.json',import.meta.url)));
const exact=pin.blobs, paths=Object.keys(exact), installed={v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v16Installed:true,v27Installed:true,v15Installed:true,v28Installed:true}, other='a'.repeat(40);
test('v28 requires installed policy and one exact complete Suga-only release',()=>{
 assert.equal(assertPullRequestEvolutionScope(other,paths,exact,installed).sugaFull,true);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths,exact,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v16Installed:true,v27Installed:true,v15Installed:true}));
 for (const p of ['src/main.js','src/render/animation-sprites.js','src/content/animation-assets.js','public/assets/animation/manifest.json','public/assets/animation/suga-steal-right.webp'])
  assert.throws(()=>assertPullRequestEvolutionScope(other,paths,{...exact,[p]:other},installed),/unreviewed object/);
 assert.throws(()=>assertPullRequestEvolutionScope(other,paths.slice(1),Object.fromEntries(Object.entries(exact).slice(1)),installed),/exact reviewed path set/);
 const path='src/content/animation-ball-tracks.js';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,path],{...exact,[path]:other},installed),/exact reviewed path set/);
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,paths[0]],exact,installed),/exact reviewed path set/);
});
test('v28 bootstrap is standalone and only from the pinned accepted v27 base',()=>{
 const blobs=Object.fromEntries(V28_POLICY_FILES.map(p=>[p,other]));
 assert.equal(assertPullRequestEvolutionScope(V28_REVIEW_BASE,V28_POLICY_FILES,blobs,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v16Installed:true,v27Installed:true,v15Installed:true}).verifierMigration,true);
 assert.throws(()=>assertPullRequestEvolutionScope(other,V28_POLICY_FILES,blobs,{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v16Installed:true,v27Installed:true,v15Installed:true}),/bootstrap pinned/);
 assert.throws(()=>assertPullRequestEvolutionScope(V28_REVIEW_BASE,V28_POLICY_FILES,blobs,installed),/bootstrap pinned/);
 assert.throws(()=>assertPullRequestEvolutionScope(V28_REVIEW_BASE,[...V28_POLICY_FILES,...paths],{...blobs,...exact},{v7Installed:true,v8Installed:true,v9Installed:true,v10Installed:true,v11Installed:true,v12Installed:true,v13Installed:true,v14Installed:true,v16Installed:true,v27Installed:true,v15Installed:true}),/standalone/);
});
test('v28 preserves unrelated identities and fails on a missing historical Suga row',()=>{
 const history=JSON.parse(readFileSync(new URL('../docs/animation-production/PR17_AUDIT_EXPECTED_SIGNATURES.json',import.meta.url))).signatures;
 const current=exactLiveFindings(history,{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true});
 const live=exactLiveFindings(history,{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true});
 const removed=pin.rows.map(r=>'missing-clip|suga|'+r.direction+'|'+r.clip+'|original-authored');
 assert.deepEqual(current.filter(k=>!live.includes(k)).sort(),removed.sort());
 assert.throws(()=>exactLiveFindings(history.filter(k=>k!==removed[0]),{mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,sugaFull:true}),/missing historical Suga/);
});

test('v28 refuses an unrelated change even with the entire Suga art set present',()=>{
 const p='src/content/teams.js';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,p],{...exact,[p]:other},installed),/exact reviewed path set/);
});


test('v28 rejects an unreviewed opposite-side atlas and preserves the stock right nudge contract',()=>{
 assert.equal(pin.rows.length,23);
 assert.ok(pin.rows.every(r=>r.direction==='right'));
 const left='public/assets/animation/suga-dunk-power-left.webp';
 assert.throws(()=>assertPullRequestEvolutionScope(other,[...paths,left],{...exact,[left]:other},installed),/exact reviewed path set/);
});
