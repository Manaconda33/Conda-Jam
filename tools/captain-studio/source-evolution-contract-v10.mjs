// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Alex candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v9Scope,
  assertVersionedSourceEvolution as v9Evolution,
  assertCurrentPinnedSource as v9Pin,
  exactLiveFindings as v9Findings,
  auditExpectations as v9Audit,
  V9_POLICY_FILES,
} from './source-evolution-contract-v9.mjs';
import {readFileSync} from 'node:fs';

export const V10_MODULE='tools/captain-studio/source-evolution-contract-v10.mjs';
export const V10_REVIEW_BASE='081a791819508f39f70f1aba522cc7c7562a5789';
const policyPinsPath='docs/animation-production/ALEX_V10_APPROVED_PINS.json';
export const V10_POLICY_FILES=Object.freeze([
  V10_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V10.md',
  'tests/captain-studio-source-evolution-v10.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/ALEXITHYMIA_V9_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Alex exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['pickup','rebound','pass','jumper','variant','steal','layup','dunk']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/neon-(.+)-presentation\.mjs|tests\/neon-(.+)-presentation\.test\.js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/alex-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/alex\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V10_REVIEW_BASE&&pin.rows.length===24&&new Set(pin.rows).size===24&&pin.drawings===251,'requires full exact Alex coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/alex-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isAlex=paths=>paths.some(p=>/^public\/assets\/animation\/alex-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V10_MODULE||p===policyPinsPath);
const verifyAlex=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V10_REVIEW_BASE&&version.v9Installed&&!version.v10Installed,'bootstrap pinned to v9 main');
  fail(exactList(paths,[...V10_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:10,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:false,verifierMigration:true};
 }
 if(isAlex(paths)){
  fail(version.v10Installed&&version.v9Installed,'approved successor module not installed on trusted base');
  verifyAlex(paths,blobs);
  return {policyVersion:10,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,verifierMigration:false};
 }
 return {...v9Scope(base,paths,blobs,version),alexFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const alexFull=isAlex(paths);
 if(alexFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Alex path: '+p);
 const ignored=new Set(V10_POLICY_FILES.filter(p=>!V9_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!alexFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,alexFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v9Evolution(inherited,inheritedBlobs);
 fail(!alexFull||era.alexithymiaFull,'Alex may not replace the accepted Alexithymia release');
 return {...era,alexFull,policyVersion:10};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.alexFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v9Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v9Findings(historical,evolution);
 if(!evolution.alexFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|alex|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Alex finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v9Audit(historical,evolution);
 if(!evolution.alexFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
