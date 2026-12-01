// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Avek candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v10Scope,
  assertVersionedSourceEvolution as v10Evolution,
  assertCurrentPinnedSource as v10Pin,
  exactLiveFindings as v10Findings,
  auditExpectations as v10Audit,
  V10_POLICY_FILES,
} from './source-evolution-contract-v10.mjs';
import {readFileSync} from 'node:fs';

export const V11_MODULE='tools/captain-studio/source-evolution-contract-v11.mjs';
export const V11_REVIEW_BASE='3a55d2496206c1c855eb512381222afb9b2667b6';
const policyPinsPath='docs/animation-production/AVEK_V11_APPROVED_PINS.json';
export const V11_POLICY_FILES=Object.freeze([
  V11_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V11.md',
  'tests/captain-studio-source-evolution-v11.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/ALEX_V10_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Avek exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs','tests/avek-receive-camera.test.js',
]);
const supportedPresentation = new Set(['pickup','rebound','pass','steal','layup','dunk']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/avek-(.+)-presentation\.mjs|tests\/avek-(.+)-presentation\.test\.js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/avek-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/avek\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V11_REVIEW_BASE&&pin.rows.length===23&&new Set(pin.rows).size===23&&pin.drawings===241,'requires full exact Avek coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/avek-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isAvek=paths=>paths.some(p=>/^public\/assets\/animation\/avek-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V11_MODULE||p===policyPinsPath);
const verifyAvek=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V11_REVIEW_BASE&&version.v10Installed&&!version.v11Installed,'bootstrap pinned to v10 main');
  fail(exactList(paths,[...V11_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:11,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:false,verifierMigration:true};
 }
 if(isAvek(paths)){
  fail(version.v11Installed&&version.v10Installed,'approved successor module not installed on trusted base');
  verifyAvek(paths,blobs);
  return {policyVersion:11,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,verifierMigration:false};
 }
 return {...v10Scope(base,paths,blobs,version),avekFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const avekFull=isAvek(paths);
 if(avekFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Avek path: '+p);
 const ignored=new Set(V11_POLICY_FILES.filter(p=>!V10_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!avekFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,avekFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v10Evolution(inherited,inheritedBlobs);
 fail(!avekFull||era.alexFull,'Avek may not replace the accepted Alex release');
 return {...era,avekFull,policyVersion:11};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.avekFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v10Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v10Findings(historical,evolution);
 if(!evolution.avekFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|avek|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Avek finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v10Audit(historical,evolution);
 if(!evolution.avekFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
