// v37 admits the reviewed possession presentation and its separate verifier PR.
// Git supplies both sides of every change. No paths or object IDs come from PR text.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {
  assertVersionedSourceEvolution as previousEvolution,
  assertCurrentPinnedSource as previousPin
} from './source-evolution-contract-v36.mjs';

export const V37_MODULE='tools/captain-studio/source-evolution-contract-v37.mjs';
export const V37_REVIEW_BASE='798be139e528e20ef80c995c4b6cbf7384bda6b5';
const manifest='docs/animation-production/POSSESSION_V37_APPROVED_PINS.json';
const shared=['.github/workflows/captain-studio-baseline-verify.yml','tools/captain-studio/verify-baseline.mjs'];
export const V37_SHARED_FILES=Object.freeze(shared);
const fail=(ok,why)=>{if(!ok)throw Error('v37 possession review: '+why)};
const sha=s=>typeof s==='string'&&/^[0-9a-f]{40}$/.test(s);
const blob=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');

// The module itself is reviewed on the policy-only PR. Once installed its
// identity comes from the trusted base. A release PR cannot edit this set.
const policy={
  [V37_MODULE]:{before:null,after:blob(readFileSync(new URL(import.meta.url)))},
  "docs/animation-production/POSSESSION_V37_APPROVED_PINS.json":{"before":null,"after":"eb687d38419d89d41fb160ee091195862fa3feac"},
  "docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V37.md":{"before":null,"after":"819dfcf9d550620e62795ff70362444f0d8c7d57"},
  "tests/captain-studio-source-evolution-v37.test.js":{"before":null,"after":"cafd240a93578064aebe5d336848b406d6d0a788"},
  ".github/workflows/captain-studio-baseline-verify.yml":{"before":"710ebe23a7e9baa3b9870a7b078f7180153667b7","after":"ef66d42755af1b7b795b2719c5a57feee8138e4d"},
  "tools/captain-studio/verify-baseline.mjs":{"before":"b76d96a474d9032a4da4d9d464a638679fabc10c","after":"d3d14454ba84c277258bc53aa87f17f758981d75"},
};
export const V37_POLICY_FILES=Object.freeze(Object.keys(policy));
const bytes=readFileSync(new URL('../../'+manifest,import.meta.url));
fail(blob(bytes)===policy[manifest].after,'pin manifest changed');
const pins=JSON.parse(bytes);
fail(pins.base===V37_REVIEW_BASE&&pins.pr===97&&sha(pins.head)&&sha(pins.headTree)&&sha(pins.baseTree),'wrong review');
const game=pins.blobs;
const approved=['src/main.js','src/render/possession.js','src/style.css','tests/possession.test.js','tools/build.mjs'];
fail(Object.keys(game).length===approved.length&&approved.every(p=>Object.hasOwn(game,p)),'wrong candidate paths');
for(const path of approved){
  const {before,after}=game[path];
  fail((before===null||sha(before))&&sha(after)&&before!==after,'invalid pin '+path);
}

function exactChanges(changes,expected){
  const seen=new Set();
  for(const row of changes){
    const {path,before,after,oldMode,mode,status}=row;
    fail(!seen.has(path)&&Object.hasOwn(expected,path),'unexpected or duplicate path '+path);
    seen.add(path);
    const pin=expected[path],added=pin.before===null;
    fail(before===pin.before&&after===pin.after,'object drift '+path);
    fail(mode==='100644'&&oldMode===(added?'000000':'100644')&&status===(added?'A':'M'),'wrong file type or mode '+path);
  }
  fail(seen.size===Object.keys(expected).length,'incomplete change set');
}

export function parseGitChanges(raw){
  const fields=raw.split('\0');
  fail(fields.pop()===''&&fields.length%2===0,'malformed Git diff');
  const rows=[];
  for(let i=0;i<fields.length;i+=2){
    const m=/^:(\d{6}) (\d{6}) ([0-9a-f]{40}) ([0-9a-f]{40}) ([A-Z])$/.exec(fields[i]);
    fail(m&&fields[i+1],'malformed Git change');
    rows.push({path:fields[i+1],oldMode:m[1],mode:m[2],status:m[5],
      before:m[3]==='0'.repeat(40)?null:m[3],after:m[4]});
  }
  return rows;
}

const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024});
const repository={
  tree:ref=>git('rev-parse','--verify',ref+'^{tree}').trim(),
  parents:ref=>git('rev-list','--parents','-1',ref).trim().split(' ').slice(1),
  ancestor:(base,ref)=>{git('merge-base','--is-ancestor',base,ref);return true},
  changes:(from,to)=>parseGitChanges(git('diff','--raw','--no-abbrev','--no-renames',
    '--ignore-submodules=none','-z',from,to,'--'))
};

function checkOrigin(repo){
  fail(repo.tree(pins.base)===pins.baseTree&&repo.ancestor(pins.base,'HEAD'),'reviewed release is not an ancestor');
}

function checkInstallation(repo,base){
  // Accept a squash commit or a normal merge of the reviewed policy directly
  // onto the approved base. Content must match in both cases.
  const parents=repo.parents(base);
  fail(parents[0]===pins.base&&(parents.length===1||parents.length===2&&
    repo.ancestor(pins.base,parents[1])&&repo.tree(base)===repo.tree(parents[1])),'unexpected policy ancestry');
  exactChanges(repo.changes(pins.base,base),policy);
}

export function assertPullRequestEvolutionScope(base,head,number,repo=repository){
  fail(sha(base)&&sha(head)&&/^[1-9]\d*$/.test(String(number)),'missing trusted PR identity');
  checkOrigin(repo);
  const parents=repo.parents('HEAD');
  fail(parents.length===2&&parents[0]===base&&parents[1]===head,'checkout differs from PR merge parents');
  if(base===pins.base){
    fail(Number(number)!==pins.pr&&repo.ancestor(base,head)&&repo.tree(head)===repo.tree('HEAD'),'wrong policy base or merge tree');
    exactChanges(repo.changes(base,'HEAD'),policy);
    return {policyVersion:37,verifierMigration:true,possession:false};
  }
  fail(String(number)===String(pins.pr)&&head===pins.head,'only the reviewed PR head is eligible');
  checkInstallation(repo,base);
  const sourceParents=repo.parents(head);
  fail(sourceParents.length===1&&sourceParents[0]===pins.base&&repo.tree(head)===pins.headTree,'candidate ancestry or tree changed');
  exactChanges(repo.changes(pins.base,head),game);
  exactChanges(repo.changes(base,'HEAD'),game);
  return {policyVersion:37,verifierMigration:false,possession:true};
}

// The old chain is evaluated on its exact last approved tree. The complete
// delta from that tree to HEAD is checked separately, including manual audits.
export function validateRelease(repo=repository){
  checkOrigin(repo);
  const changes=repo.changes(pins.base,'HEAD');
  const applied=changes.some(row=>Object.hasOwn(game,row.path));
  exactChanges(changes,applied?{...policy,...game}:policy);
  if(applied)checkInstallation(repo,repo.parents('HEAD')[0]);
  return applied;
}

export function assertVersionedSourceEvolution(snapshot,repo=repository){
  const possession=validateRelease(repo);
  const history=repo.changes(snapshot,pins.base);
  const paths=history.map(row=>row.path);
  const objects=Object.fromEntries(history.map(row=>[row.path,row.after]));
  const era=previousEvolution(paths,objects);
  fail(era.policyVersion===36&&era.lulaFull&&era.visualQa&&era.kriosVisualQa,'incomplete historical artwork review');
  return {...era,policyVersion:37,possession};
}

export function assertCurrentPinnedSource(path,original,head,era){
  if(era.possession&&Object.hasOwn(game,path)){
    fail(head===game[path].after,'unreviewed live object '+path);
    if(game[path].before===null)fail(original==null,'unexpected predecessor '+path);
    else previousPin(path,original,game[path].before,era);
  }else previousPin(path,original,head,era);
}
