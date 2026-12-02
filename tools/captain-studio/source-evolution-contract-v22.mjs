// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Heph candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v21Scope,
  assertVersionedSourceEvolution as v21Evolution,
  assertCurrentPinnedSource as v21Pin,
  exactLiveFindings as v21Findings,
  auditExpectations as v21Audit,
  V21_POLICY_FILES,
} from './source-evolution-contract-v21.mjs';
import {readFileSync} from 'node:fs';

export const V22_MODULE='tools/captain-studio/source-evolution-contract-v22.mjs';
export const V22_REVIEW_BASE='f86a900a7d667516377c5bebbeb29da8021f3623';
const policyPinsPath='docs/animation-production/HEPH_V22_APPROVED_PINS.json';
export const V22_POLICY_FILES=Object.freeze([
  V22_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V22.md',
  'tests/captain-studio-source-evolution-v22.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/TOPH_V21_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Heph exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/heph-(.+)-presentation\.mjs|tests\/heph-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/heph-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/heph\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/heph-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/heph-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V22_REVIEW_BASE&&pin.rows.length===24&&moves.size===24&&pin.drawings===251&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===24&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 24 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isHeph=paths=>paths.some(p=>/^public\/assets\/animation\/heph-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V22_MODULE||p===policyPinsPath);
const verifyHeph=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V22_REVIEW_BASE&&version.v21Installed&&!version.v22Installed,'bootstrap pinned to v21 main');
  fail(exactList(paths,[...V22_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:22,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:false,verifierMigration:true};
 }
 if(isHeph(paths)){
  fail(version.v22Installed&&version.v21Installed,'approved successor module not installed on trusted base');
  verifyHeph(paths,blobs);
  return {policyVersion:22,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,verifierMigration:false};
 }
 return {...v21Scope(base,paths,blobs,version),hephFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const hephFull=isHeph(paths);
 if(hephFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Heph path: '+p);
 const ignored=new Set(V22_POLICY_FILES.filter(p=>!V21_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!hephFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,hephFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v21Evolution(inherited,inheritedBlobs);
 fail(!hephFull||era.tophFull,'Heph may not replace the accepted Toph release');
 return {...era,hephFull,policyVersion:22};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.hephFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v21Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v21Findings(historical,evolution);
 if(!evolution.hephFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|heph|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Heph finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v21Audit(historical,evolution);
 if(!evolution.hephFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
