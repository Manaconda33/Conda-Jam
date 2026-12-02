// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Steeb candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v24Scope,
  assertVersionedSourceEvolution as v24Evolution,
  assertCurrentPinnedSource as v24Pin,
  exactLiveFindings as v24Findings,
  auditExpectations as v24Audit,
  V24_POLICY_FILES,
} from './source-evolution-contract-v24.mjs';
import {readFileSync} from 'node:fs';

export const V25_MODULE='tools/captain-studio/source-evolution-contract-v25.mjs';
export const V25_REVIEW_BASE='870dda032c7dd26d0a710dbe099c09803bbf8fd8';
const policyPinsPath='docs/animation-production/STEEB_V25_APPROVED_PINS.json';
export const V25_POLICY_FILES=Object.freeze([
  V25_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V25.md',
  'tests/captain-studio-source-evolution-v25.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/WICKED_V24_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Steeb exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/steeb-(.+)-presentation\.mjs|tests\/steeb-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/steeb-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/steeb\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/steeb-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/steeb-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V25_REVIEW_BASE&&pin.rows.length===24&&moves.size===24&&pin.drawings===251&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===24&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 24 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isSteeb=paths=>paths.some(p=>/^public\/assets\/animation\/steeb-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V25_MODULE||p===policyPinsPath);
const verifySteeb=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V25_REVIEW_BASE&&version.v24Installed&&!version.v25Installed,'bootstrap pinned to v24 main');
  fail(exactList(paths,[...V25_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:25,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:false,verifierMigration:true};
 }
 if(isSteeb(paths)){
  fail(version.v25Installed&&version.v24Installed,'approved successor module not installed on trusted base');
  verifySteeb(paths,blobs);
  return {policyVersion:25,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,tophFull:true,hephFull:true,livFull:true,wickedFull:true,steebFull:true,verifierMigration:false};
 }
 return {...v24Scope(base,paths,blobs,version),steebFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const steebFull=isSteeb(paths);
 if(steebFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Steeb path: '+p);
 const ignored=new Set(V25_POLICY_FILES.filter(p=>!V24_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!steebFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,steebFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v24Evolution(inherited,inheritedBlobs);
 fail(!steebFull||era.wickedFull,'Steeb may not replace the accepted Wicked release');
 return {...era,steebFull,policyVersion:25};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.steebFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v24Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v24Findings(historical,evolution);
 if(!evolution.steebFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|steeb|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Steeb finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v24Audit(historical,evolution);
 if(!evolution.steebFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
