// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Lavi candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v16Scope,
  assertVersionedSourceEvolution as v16Evolution,
  assertCurrentPinnedSource as v16Pin,
  exactLiveFindings as v16Findings,
  auditExpectations as v16Audit,
  V16_POLICY_FILES,
} from './source-evolution-contract-v16.mjs';
import {readFileSync} from 'node:fs';

export const V17_MODULE='tools/captain-studio/source-evolution-contract-v17.mjs';
export const V17_REVIEW_BASE='7a9a87d060f90e0e0c547b92c3216ac357ea3490';
const policyPinsPath='docs/animation-production/LAVI_V17_APPROVED_PINS.json';
export const V17_POLICY_FILES=Object.freeze([
  V17_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V17.md',
  'tests/captain-studio-source-evolution-v17.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/E_INDIGO_V16_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Lavi exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['actions','block','dunk','hand','jumper','layup']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/lavi-(.+)-presentation\.mjs|tests\/lavi-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/lavi-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/lavi\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/lavi-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/lavi-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V17_REVIEW_BASE&&pin.rows.length===24&&moves.size===24&&pin.drawings===251&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===24&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 24 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isLavi=paths=>paths.some(p=>/^public\/assets\/animation\/lavi-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V17_MODULE||p===policyPinsPath);
const verifyLavi=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V17_REVIEW_BASE&&version.v16Installed&&!version.v17Installed,'bootstrap pinned to v16 main');
  fail(exactList(paths,[...V17_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:17,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:false,verifierMigration:true};
 }
 if(isLavi(paths)){
  fail(version.v17Installed&&version.v16Installed,'approved successor module not installed on trusted base');
  verifyLavi(paths,blobs);
  return {policyVersion:17,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,verifierMigration:false};
 }
 return {...v16Scope(base,paths,blobs,version),laviFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const laviFull=isLavi(paths);
 if(laviFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Lavi path: '+p);
 const ignored=new Set(V17_POLICY_FILES.filter(p=>!V16_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!laviFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,laviFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v16Evolution(inherited,inheritedBlobs);
 fail(!laviFull||era.eIndigoFull,'Lavi may not replace the accepted E. Indigo release');
 return {...era,laviFull,policyVersion:17};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.laviFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v16Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v16Findings(historical,evolution);
 if(!evolution.laviFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|lavi|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Lavi finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v16Audit(historical,evolution);
 if(!evolution.laviFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
