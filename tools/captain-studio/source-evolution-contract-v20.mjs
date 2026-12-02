// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete McFleurdel candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v19Scope,
  assertVersionedSourceEvolution as v19Evolution,
  assertCurrentPinnedSource as v19Pin,
  exactLiveFindings as v19Findings,
  auditExpectations as v19Audit,
  V19_POLICY_FILES,
} from './source-evolution-contract-v19.mjs';
import {readFileSync} from 'node:fs';

export const V20_MODULE='tools/captain-studio/source-evolution-contract-v20.mjs';
export const V20_REVIEW_BASE='09bbe1c1f12936c17f63f02371b9dbd514d4ad47';
const policyPinsPath='docs/animation-production/MCFLEURDEL_V20_APPROVED_PINS.json';
export const V20_POLICY_FILES=Object.freeze([
  V20_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V20.md',
  'tests/captain-studio-source-evolution-v20.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/GUMMIEFISH_V19_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('McFleurdel exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['defense','motion']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/mcfleurdel-(.+)-presentation\.mjs|tests\/mcfleurdel-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/mcfleurdel-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/mcfleurdel\/production\/raw\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
const atlasFor=r=>'public/assets/animation/mcfleurdel-'+r.clip+'-'+r.direction+'.webp';
const atlasPins=keys(pin.blobs).filter(p=>/^public\/assets\/animation\/mcfleurdel-(?:.+)-right\.webp$/.test(p));
const moves=new Set(pin.rows.map(r=>r.clip));
fail(pin.base===V20_REVIEW_BASE&&pin.rows.length===24&&moves.size===24&&pin.drawings===251&&
 pin.rows.every(r=>r&&/^[a-z0-9-]+$/.test(r.clip)&&r.direction==='right')&&
 new Set(pin.rows.map(atlasFor)).size===24&&exactList(pin.rows.map(atlasFor),atlasPins),
 'requires all 24 pinned mirror-safe right source atlases');
fail(pin.rows.every(r=>exists(pin.blobs,atlasFor(r))),'incomplete right atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isMcFleurdel=paths=>paths.some(p=>/^public\/assets\/animation\/mcfleurdel-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V20_MODULE||p===policyPinsPath);
const verifyMcFleurdel=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V20_REVIEW_BASE&&version.v19Installed&&!version.v20Installed,'bootstrap pinned to v19 main');
  fail(exactList(paths,[...V20_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:20,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:false,verifierMigration:true};
 }
 if(isMcFleurdel(paths)){
  fail(version.v20Installed&&version.v19Installed,'approved successor module not installed on trusted base');
  verifyMcFleurdel(paths,blobs);
  return {policyVersion:20,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,eIndigoFull:true,laviFull:true,riaFull:true,gummiefishFull:true,mcfleurdelFull:true,verifierMigration:false};
 }
 return {...v19Scope(base,paths,blobs,version),mcfleurdelFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const mcfleurdelFull=isMcFleurdel(paths);
 if(mcfleurdelFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative McFleurdel path: '+p);
 const ignored=new Set(V20_POLICY_FILES.filter(p=>!V19_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!mcfleurdelFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,mcfleurdelFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v19Evolution(inherited,inheritedBlobs);
 fail(!mcfleurdelFull||era.gummiefishFull,'McFleurdel may not replace the accepted Gummiefish release');
 return {...era,mcfleurdelFull,policyVersion:20};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.mcfleurdelFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v19Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v19Findings(historical,evolution);
 if(!evolution.mcfleurdelFull)return stock;
 const removing=new Set(pin.rows.map(r=>'missing-clip|mcfleurdel|'+r.direction+'|'+r.clip+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical McFleurdel finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v19Audit(historical,evolution);
 if(!evolution.mcfleurdelFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
