// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Wicked candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v23Scope,
  assertVersionedSourceEvolution as v23Evolution,
  assertCurrentPinnedSource as v23Pin,
  exactLiveFindings as v23Findings,
  auditExpectations as v23Audit,
  V23_POLICY_FILES,
} from './source-evolution-contract-v23.mjs';
import {readFileSync} from 'node:fs';

export const V24_MODULE='tools/captain-studio/source-evolution-contract-v24.mjs';
export const V24_REVIEW_BASE='4f7b40f7358c3ffe0a58d37cc7a8dd4d54d75eaa';
const policyPinsPath='docs/animation-production/WICKED_V24_APPROVED_PINS.json';
export const V24_POLICY_FILES=Object.freeze([
  V24_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V24.md',
  'tests/captain-studio-source-evolution-v24.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/LIV_V23_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Wicked exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/wicked-(.+)-presentation\.mjs|tests\/wicked-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/wicked-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/wicked\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/wicked-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/wicked-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V24_REVIEW_BASE&&pin.rows.length===23&&moves.size===23&&pin.drawings===241&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===23&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 23 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isWicked=paths=>paths.some(p=>/^public\/assets\/animation\/wicked-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V24_MODULE||p===policyPinsPath);
const verifyWicked=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V24_REVIEW_BASE&&version.v23Installed&&!version.v24Installed,'bootstrap pinned to v23 main');
  fail(exactList(paths,[...V24_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:24,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:false,verifierMigration:true};
 }
 if(isWicked(paths)){
  fail(version.v24Installed&&version.v23Installed,'approved successor module not installed on trusted base');
  verifyWicked(paths,blobs);
  return {policyVersion:24,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,verifierMigration:false};
 }
 return {...v23Scope(base,paths,blobs,version),wickedFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const wickedFull=isWicked(paths);
 if(wickedFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Wicked path: '+p);
 const ignored=new Set(V24_POLICY_FILES.filter(p=>!V23_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!wickedFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,wickedFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v23Evolution(inherited,inheritedBlobs);
 fail(!wickedFull||era.livFull,'Wicked may not replace the accepted Liv release');
 return {...era,wickedFull,policyVersion:24};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.wickedFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v23Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v23Findings(historical,evolution);
 if(!evolution.wickedFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|wicked|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Wicked finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v23Audit(historical,evolution);
 if(!evolution.wickedFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
