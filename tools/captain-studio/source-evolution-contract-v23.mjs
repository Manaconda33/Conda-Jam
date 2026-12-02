// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Liv candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v22Scope,
  assertVersionedSourceEvolution as v22Evolution,
  assertCurrentPinnedSource as v22Pin,
  exactLiveFindings as v22Findings,
  auditExpectations as v22Audit,
  V22_POLICY_FILES,
} from './source-evolution-contract-v22.mjs';
import {readFileSync} from 'node:fs';

export const V23_MODULE='tools/captain-studio/source-evolution-contract-v23.mjs';
export const V23_REVIEW_BASE='145c1cc4bb5d02b6f9b645dfb6cb3f8eec6fffd8';
const policyPinsPath='docs/animation-production/LIV_V23_APPROVED_PINS.json';
export const V23_POLICY_FILES=Object.freeze([
  V23_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V23.md',
  'tests/captain-studio-source-evolution-v23.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/HEPH_V22_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Liv exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/liv-(.+)-presentation\.mjs|tests\/liv-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/liv-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/liv\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/liv-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/liv-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V23_REVIEW_BASE&&pin.rows.length===23&&moves.size===23&&pin.drawings===241&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===23&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 23 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isLiv=paths=>paths.some(p=>/^public\/assets\/animation\/liv-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V23_MODULE||p===policyPinsPath);
const verifyLiv=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V23_REVIEW_BASE&&version.v22Installed&&!version.v23Installed,'bootstrap pinned to v22 main');
  fail(exactList(paths,[...V23_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:23,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:false,verifierMigration:true};
 }
 if(isLiv(paths)){
  fail(version.v23Installed&&version.v22Installed,'approved successor module not installed on trusted base');
  verifyLiv(paths,blobs);
  return {policyVersion:23,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,verifierMigration:false};
 }
 return {...v22Scope(base,paths,blobs,version),livFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const livFull=isLiv(paths);
 if(livFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Liv path: '+p);
 const ignored=new Set(V23_POLICY_FILES.filter(p=>!V22_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!livFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,livFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v22Evolution(inherited,inheritedBlobs);
 fail(!livFull||era.hephFull,'Liv may not replace the accepted Heph release');
 return {...era,livFull,policyVersion:23};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.livFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v22Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v22Findings(historical,evolution);
 if(!evolution.livFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|liv|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Liv finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v22Audit(historical,evolution);
 if(!evolution.livFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
