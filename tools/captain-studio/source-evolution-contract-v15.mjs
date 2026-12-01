// Narrow successor module. Populate the signed-off pin inventory only from the
// separately reviewed, complete DragonQueen candidate. This module never trusts PR inputs to set policy.
import {
  assertPullRequestEvolutionScope as v14Scope,
  assertVersionedSourceEvolution as v14Evolution,
  assertCurrentPinnedSource as v14Pin,
  exactLiveFindings as v14Findings,
  auditExpectations as v14Audit,
  V14_POLICY_FILES,
} from './source-evolution-contract-v14.mjs';
import {readFileSync} from 'node:fs';

export const V15_MODULE='tools/captain-studio/source-evolution-contract-v15.mjs';
export const V15_REVIEW_BASE='294440db84da8ff807eb95623aceb04549e5c716';
const policyPinsPath='docs/animation-production/DRAGON_QUEEN_V15_APPROVED_PINS.json';
export const V15_POLICY_FILES=Object.freeze([
  V15_MODULE,
  policyPinsPath,
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V15.md',
  'tests/captain-studio-source-evolution-v15.test.js',
  'tools/captain-studio/verify-baseline.mjs',
  '.github/workflows/captain-studio-baseline-verify.yml',
]);
const pin=JSON.parse(readFileSync(new URL('../../'+policyPinsPath,import.meta.url),'utf8'));
const priorPin=JSON.parse(readFileSync(new URL('../../docs/animation-production/DEA_V14_APPROVED_PINS.json',import.meta.url),'utf8'));
const exists=(o,k)=>Object.hasOwn(o,k);
const fail=(x,m)=>{if(!x)throw Error('DragonQueen exact successor: '+m)};
const sha=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const shared=new Set(['public/assets/animation/manifest.json','src/content/animation-assets.js','src/main.js','src/render/animation-sprites.js']);
const additionallyAllowed=new Set([
  'tools/build.mjs',
]);
const supportedPresentation = new Set(['hand','pass','dunk','source','steal','layup']);
const validPresentation=p=>{
 const m=/^(?:src\/render\/dragon-queen-(.+)-presentation\.mjs|tests\/dragon-queen-(.+)-presentation\.test\.m?js)$/.exec(p);
 return !!m&&supportedPresentation.has(m[1]??m[2]);
};
const allowed=p=>shared.has(p)||additionallyAllowed.has(p)||validPresentation(p)||/^public\/assets\/animation\/dragon-queen-[a-z0-9-]+-right\.webp$/.test(p)||/^tools\/generate-art\/studio\/dragon-queen\/production\/[a-z0-9-]+\.png$/.test(p);
const keys=o=>Object.keys(o).sort();
const exactList=(a,b)=>a.length===b.length&&a.slice().sort().every((p,i)=>p===b[i]);
fail(pin.base===V15_REVIEW_BASE&&pin.rows.length===23&&new Set(pin.rows).size===23&&pin.drawings===241,'requires full exact DragonQueen coverage');
fail(pin.rows.every(k=>exists(pin.blobs,'public/assets/animation/dragon-queen-'+k+'-right.webp')),'incomplete atlas pins');
fail(keys(pin.blobs).every(p=>allowed(p)&&sha(pin.blobs[p])),'unapproved policy path/object');
const isDragonQueen=paths=>paths.some(p=>/^public\/assets\/animation\/dragon-queen-[a-z0-9-]+-right\.webp$/.test(p));
const policy=paths=>paths.some(p=>p===V15_MODULE||p===policyPinsPath);
const verifyDragonQueen=(paths,blobs)=>{
 fail(exactList(paths,keys(pin.blobs))&&exactList(Object.keys(blobs),keys(pin.blobs)),'requires exact reviewed path set');
 for(const p of paths)fail(blobs[p]===pin.blobs[p],'unreviewed object: '+p);
};
export function assertPullRequestEvolutionScope(base,paths,blobs,version={}){
 fail(sha(base),'malformed trusted base');
 if(policy(paths)){
  fail(base===V15_REVIEW_BASE&&version.v14Installed&&!version.v15Installed,'bootstrap pinned to v14 main');
  fail(exactList(paths,[...V15_POLICY_FILES].sort())&&paths.every(p=>sha(blobs[p])),'bootstrap must be standalone');
  return {policyVersion:15,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:false,verifierMigration:true};
 }
 if(isDragonQueen(paths)){
  fail(version.v15Installed&&version.v14Installed,'approved successor module not installed on trusted base');
  verifyDragonQueen(paths,blobs);
  return {policyVersion:15,mythReceive:true,mythFull:true,annaFull:true,alexithymiaFull:true,alexFull:true,avekFull:true,ciliaFull:true,colossusFull:true,deaFull:true,dragonQueenFull:true,verifierMigration:false};
 }
 return {...v14Scope(base,paths,blobs,version),dragonQueenFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs){
 const dragonQueenFull=isDragonQueen(paths);
 if(dragonQueenFull)for(const p of keys(pin.blobs))fail(paths.includes(p)&&blobs[p]===pin.blobs[p],'incomplete or modified cumulative DragonQueen path: '+p);
 const ignored=new Set(V15_POLICY_FILES.filter(p=>!V14_POLICY_FILES.includes(p)));
 const inherited=paths.filter(p=>!ignored.has(p)&&(!dragonQueenFull||!exists(pin.blobs,p)||exists(priorPin.blobs,p)));
 const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,dragonQueenFull&&exists(pin.blobs,p)?priorPin.blobs[p]:blobs[p]]));
 const era=v14Evolution(inherited,inheritedBlobs);
 fail(!dragonQueenFull||era.deaFull,'DragonQueen may not replace the accepted Dea release');
 return {...era,dragonQueenFull,policyVersion:15};
}
export function assertCurrentPinnedSource(path,original,head,evolution){
 if(evolution.dragonQueenFull&&exists(pin.blobs,path))fail(head===pin.blobs[path],'unreviewed successor at '+path);
 else v14Pin(path,original,head,evolution);
}
export function exactLiveFindings(historical,evolution){
 const stock=v14Findings(historical,evolution);
 if(!evolution.dragonQueenFull)return stock;
 const removing=new Set(pin.rows.map(k=>'missing-clip|dragon-queen|right|'+k+'|original-authored'));
 fail(stock.length===new Set(stock).size&&[...removing].every(s=>stock.includes(s)),'missing historical DragonQueen finding');
 return stock.filter(s=>!removing.has(s));
}
export function auditExpectations(historical,evolution){
 const stock=v14Audit(historical,evolution);
 if(!evolution.dragonQueenFull)return stock;
 return {...stock,inspectedClips:stock.inspectedClips+23,originalAuthoredClips:stock.originalAuthoredClips+23,
  uniqueSourceAtlases:stock.uniqueSourceAtlases+23,uniqueSourceDrawings:stock.uniqueSourceDrawings+241,
  missingClipAssignments:stock.missingClipAssignments-23,totalFindings:stock.totalFindings-23};
}
