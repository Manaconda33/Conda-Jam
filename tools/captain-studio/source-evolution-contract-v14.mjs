// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Dea candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v13Scope,
  assertVersionedSourceEvolution as v13Evolution,
  assertCurrentPinnedSource as v13Pin,
  exactLiveFindings as v13Findings,
  auditExpectations as v13Audit,
  V13_POLICY_FILES,
} from './source-evolution-contract-v13.mjs';
import {readFileSync} from 'node:fs';

export const V14_MODULE='tools/captain-studio/source-evolution-contract-v14.mjs';
export const V14_REVIEW_BASE='4852e9d21897b54f1f1fca9c8d7cc3b83a545896';
const policyPinsPath='docs/animation-production/DEA_V14_APPROVED_PINS.json';
export const V14_POLICY_FILES=Object.freeze([
  V14_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V14.md',
  'tests/captain-studio-source-evolution-v14.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/COLOSSUS_V13_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Dea exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['hand','skill','dunk','source']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/dea-(.+)-presentation\.mjs|tests\/dea-(.+)-presentation\.test\.js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/dea-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/dea\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V14_REVIEW_BASE&&pin.rows.length===23&&new Set(pin.rows).size===23&&pin.drawings===241,'requires full exact Dea coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/dea-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isDea=paths=>paths.some(p=>/^public\/assets\/animation\/dea-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V14_MODULE||p===policyPinsPath);
const verifyDea=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V14_REVIEW_BASE&&version.v13Installed&&!version.v14Installed,'bootstrap pinned to v13 main');
  fail(exactList(paths,[...V14_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:14,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:false,verifierMigration:true};
 }
 if(isDea(paths)){
  fail(version.v14Installed&&version.v13Installed,'approved successor module not installed on trusted base');
  verifyDea(paths,blobs);
  return {policyVersion:14,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,verifierMigration:false};
 }
 return {...v13Scope(base,paths,blobs,version),deaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const deaFull=isDea(paths);
 if(deaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Dea path: '+p);
 const ignored=new Set(V14_POLICY_FILES.filter(p=>!V13_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!deaFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,deaFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v13Evolution(inherited,inheritedBlobs);
 fail(!deaFull||era.colossusFull,'Dea may not replace the accepted Colossus release');
 return {...era,deaFull,policyVersion:14};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.deaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v13Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v13Findings(historical,evolution);
 if(!evolution.deaFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|dea|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Dea finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v13Audit(historical,evolution);
 if(!evolution.deaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
