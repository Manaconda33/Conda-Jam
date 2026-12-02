// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete EOW candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v26Scope,
  assertVersionedSourceEvolution as v26Evolution,
  assertCurrentPinnedSource as v26Pin,
  exactLiveFindings as v26Findings,
  auditExpectations as v26Audit,
  V26_POLICY_FILES,
} from './source-evolution-contract-v26.mjs';
import {readFileSync} from 'node:fs';

export const V27_MODULE='tools/captain-studio/source-evolution-contract-v27.mjs';
export const V27_REVIEW_BASE='9e2a1bc5d865ae64adbf531ce6aca32e1a1c264d';
const policyPinsPath='docs/animation-production/EOW_V27_APPROVED_PINS.json';
export const V27_POLICY_FILES=Object.freeze([
  V27_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V27.md',
  'tests/captain-studio-source-evolution-v27.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/JENNIFER_V26_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('EOW exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/eow-(.+)-presentation\.mjs|tests\/eow-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/eow-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/eow\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/eow-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/eow-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V27_REVIEW_BASE&&pin.rows.length===24&&moves.size===24&&pin.drawings===251&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===24&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 24 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isEOW=paths=>paths.some(p=>/^public\/assets\/animation\/eow-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V27_MODULE||p===policyPinsPath);
const verifyEOW=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V27_REVIEW_BASE&&version.v26Installed&&!version.v27Installed,'bootstrap pinned to v26 main');
  fail(exactList(paths,[...V27_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:27,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:false,verifierMigration:true};
 }
 if(isEOW(paths)){
  fail(version.v27Installed&&version.v26Installed,'approved successor module not installed on trusted base');
  verifyEOW(paths,blobs);
  return {policyVersion:27,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,jenniferFull:true,eowFull:true,verifierMigration:false};
 }
 return {...v26Scope(base,paths,blobs,version),eowFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const eowFull=isEOW(paths);
 if(eowFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative EOW path: '+p);
 const ignored=new Set(V27_POLICY_FILES.filter(p=>!V26_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!eowFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,eowFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v26Evolution(inherited,inheritedBlobs);
 fail(!eowFull||era.jenniferFull,'EOW may not replace the accepted Jennifer release');
 return {...era,eowFull,policyVersion:27};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.eowFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v26Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v26Findings(historical,evolution);
 if(!evolution.eowFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|eow|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical EOW finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v26Audit(historical,evolution);
 if(!evolution.eowFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
