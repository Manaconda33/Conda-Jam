// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete Cilia candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v11Scope,
  assertVersionedSourceEvolution as v11Evolution,
  assertCurrentPinnedSource as v11Pin,
  exactLiveFindings as v11Findings,
  auditExpectations as v11Audit,
  V11_POLICY_FILES,
} from './source-evolution-contract-v11.mjs';
import {readFileSync} from 'node:fs';

export const V12_MODULE='tools/captain-studio/source-evolution-contract-v12.mjs';
export const V12_REVIEW_BASE='a7590ce41586b2fbfae5b4574215bbed9435204a';
const policyPinsPath='docs/animation-production/CILIA_V12_APPROVED_PINS.json';
export const V12_POLICY_FILES=Object.freeze([
  V12_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V12.md',
  'tests/captain-studio-source-evolution-v12.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/AVEK_V11_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('Cilia exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs','tests/cilia-block-camera.test.js',
]);
const supportedPresentation = new Set(['pickup','receive','pass','steal','layup','dunk','jumper','source']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/cilia-(.+)-presentation\.mjs|tests\/cilia-(.+)-presentation\.test\.js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/cilia-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/cilia\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V12_REVIEW_BASE&&pin.rows.length===24&&new Set(pin.rows).size===24&&pin.drawings===251,'requires full exact Cilia coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/cilia-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isCilia=paths=>paths.some(p=>/^public\/assets\/animation\/cilia-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V12_MODULE||p===policyPinsPath);
const verifyCilia=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V12_REVIEW_BASE&&version.v11Installed&&!version.v12Installed,'bootstrap pinned to v11 main');
  fail(exactList(paths,[...V12_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:12,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:false,verifierMigration:true};
 }
 if(isCilia(paths)){
  fail(version.v12Installed&&version.v11Installed,'approved successor module not installed on trusted base');
  verifyCilia(paths,blobs);
  return {policyVersion:12,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,verifierMigration:false};
 }
 return {...v11Scope(base,paths,blobs,version),ciliaFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const ciliaFull=isCilia(paths);
 if(ciliaFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative Cilia path: '+p);
 const ignored=new Set(V12_POLICY_FILES.filter(p=>!V11_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!ciliaFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,ciliaFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v11Evolution(inherited,inheritedBlobs);
 fail(!ciliaFull||era.avekFull,'Cilia may not replace the accepted Avek release');
 return {...era,ciliaFull,policyVersion:12};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.ciliaFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v11Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v11Findings(historical,evolution);
 if(!evolution.ciliaFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|cilia|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical Cilia finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v11Audit(historical,evolution);
 if(!evolution.ciliaFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+24,originalAuthoredClips:stock.originalAuthoredClips+24,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+24,uniqueSourceDrawings:stock.uniqueSourceDrawings+251,
  missingClipAssignments:stock.missingClipAssignments-24,totalFindings:stock.totalFindings-24};
}
