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
export const V37_GATE='.github/workflows/possession-source-review.yml';
const installed98='14b5ed4bdfa3ccc3322fb2bf09549679c4a79db6';
const reviewed98='3d0bca5b6187e78bfb40305982c12b0cf32567a8';
const tree98='1183ba90d04fd9603f000f8cf678322ccd1be278';
const policyDraft='f3d8f9aab240143a3e9166fc8999c135b2ee78a0';
const manifest='docs/animation-production/POSSESSION_V37_APPROVED_PINS.json';
const shared=['.github/workflows/captain-studio-baseline-verify.yml','tools/captain-studio/verify-baseline.mjs'];
export const V37_SHARED_FILES=Object.freeze(shared);
const fail=(ok,why)=>{if(!ok)throw Error('v37 possession review: '+why)};
const sha=s=>typeof s==='string'&&/^[0-9a-f]{40}$/.test(s);
const blob=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');

// The independently reviewed correction head supplies the two verifier objects.
// The base-owned workflow checks the entire policy payload except itself.
// The reviewer records the final head and tree outside that payload.
const policy={
  "docs/animation-production/POSSESSION_V37_APPROVED_PINS.json":{"before":null,"after":"eb687d38419d89d41fb160ee091195862fa3feac"},
  "docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V37.md":{"before":null,"after":"87d9c010b8c5df2749d56bcabc85393690536e3e"},
  "tests/captain-studio-source-evolution-v37.test.js":{"before":null,"after":"d80c5b89d31cf72597458044cc07b4dc89aebb81"},
  ".github/workflows/captain-studio-baseline-verify.yml":{"before":"710ebe23a7e9baa3b9870a7b078f7180153667b7","after":"ef66d42755af1b7b795b2719c5a57feee8138e4d"},
  "tools/captain-studio/verify-baseline.mjs":{"before":"b76d96a474d9032a4da4d9d464a638679fabc10c","after":"d3d14454ba84c277258bc53aa87f17f758981d75"},
};
export const V37_POLICY_FILES=Object.freeze([...Object.keys(policy),V37_MODULE,V37_GATE]);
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
  blob:(ref,path)=>git('rev-parse','--verify',ref+':'+path).trim(),
  tree:ref=>git('rev-parse','--verify',ref+'^{tree}').trim(),
  parents:ref=>git('rev-list','--parents','-1',ref).trim().split(' ').slice(1),
  ancestor:(base,ref)=>{git('merge-base','--is-ancestor',base,ref);return true},
  changes:(from,to)=>parseGitChanges(git('diff','--raw','--no-abbrev','--no-renames','--no-ext-diff','--no-textconv',
    '--ignore-submodules=none','-z',from,to,'--'))
};

function checkOrigin(repo){
  fail(repo.tree(pins.base)===pins.baseTree&&repo.ancestor(pins.base,'HEAD'),'reviewed release is not an ancestor');
}

const before99={
  [V37_MODULE]:'e0e2c6876396a69a158ca87a7c873c9471318735',
  [V37_GATE]:'56548ac3272856c54e07bcb255fc5d7b34e034b0',
  'tests/captain-studio-source-evolution-v37.test.js':'fac8b641d4e0df09721b650e3db5cbc31f989854',
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V37.md':'652b85afd154e0f3305cec23cf2439d818b80402'
};

function checkInstallation(repo,base,expectedHead){
  const original=repo.parents(installed98),review=repo.parents(reviewed98);
  fail(original?.length===2&&original[0]===pins.base&&original[1]===reviewed98&&
    review?.length===1&&review[0]===policyDraft&&repo.tree(installed98)===tree98&&
    repo.tree(reviewed98)===tree98,'wrong #98 history or merge tree');
  const parents=repo.parents(base);
  const head=parents?.[1];
  fail(parents?.length===2&&parents[0]===installed98&&sha(head)&&
    (!expectedHead||head===expectedHead),'unexpected policy merge parents');
  const previous=repo.parents(head);
  fail(previous?.length===1&&previous[0]===installed98&&
    repo.tree(base)===repo.tree(head),'wrong #99 history or merge tree');
  const installed={...policy};
  for(const path of [V37_MODULE,V37_GATE]){
    const after=repo.blob(head,path);
    fail(sha(after),'missing reviewed verifier '+path);
    installed[path]={before:null,after};
  }
  const correction=Object.fromEntries(Object.entries(before99).map(([path,before])=>
    [path,{before,after:installed[path].after}]));
  exactChanges(repo.changes(installed98,base),correction);
  exactChanges(repo.changes(pins.base,base),installed);
  return installed;
}

function checkGame(repo,base,tip='HEAD',reviewed){
  const parents=repo.parents(tip);
  fail(parents?.length===2&&parents[0]===base&&parents[1]===pins.head,
    'wrong #97 merge parents');
  const installed=checkInstallation(repo,base,reviewed);
  const source=repo.parents(pins.head);
  fail(source?.length===1&&source[0]===pins.base&&repo.tree(pins.head)===pins.headTree,
    'candidate ancestry or tree changed');
  exactChanges(repo.changes(pins.base,pins.head),game);
  exactChanges(repo.changes(base,tip),game);
  return installed;
}

// #101 installs this verifier on the exact #97 release. Only #100 can follow.
const release97='b046e5b284374cedbd3860ecbacd924b558371e8';
const cameraHead='f7728a4c4ea3a7d28b7e0512fd037122a3df6075';
const cameraFiles={
  'src/render/camera-tracking.js':{before:'f90a691265881c09c2c41b105b021461195094e5',after:'8f3dd9d91275a0cbf6d84f303a87d8866db36e31'},
  'tests/camera-tracking.test.js':{before:'d4d4e43357013d3082f84f81494cc210fc0ad039',after:'b039bf171dc4856ceee8f20e91d32610d7ddc1b9'}
};

function checkCamera(repo,base,expectedHead,tip='HEAD'){
  const installed=checkGame(repo,'803daabb90f0fd3b803634a71f2c738072cbd55c',release97,
    '14fd89159c5ed64e7179f62ecbd993ad2c5dd7cd');
  fail(repo.tree(release97)==='bf4dc985ac17ca86466f100548ef8e6e645face3','wrong #97 release tree');
  exactChanges(repo.changes(pins.base,release97),{...installed,...game});

  const update=checkVerifier(repo,base,expectedHead,release97,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(cameraHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===cameraHead&&
    source?.length===1&&source[0]===release97&&
    repo.tree(cameraHead)==='3c2a07a149bab02fcda2ef21e362c6b385cf9f2c','wrong #100 ancestry or tree');
  exactChanges(repo.changes(release97,cameraHead),cameraFiles);
  exactChanges(repo.changes(base,tip),cameraFiles);
  return update;
}

function checkVerifier(repo,base,expectedHead,release,installed){
  // The independent review and installed dispatch bind the full policy head.
  const parents=repo.parents(base),review=parents?.[1];
  fail(parents?.length===2&&parents[0]===release&&sha(review)&&
    (!expectedHead||review===expectedHead),'wrong verifier merge parents');
  const prior=repo.parents(review);
  fail(prior?.length===1&&prior[0]===release&&repo.tree(base)===repo.tree(review),
    'wrong verifier ancestry or tree');
  const update={};
  for(const path of [V37_MODULE,V37_GATE]){
    const before=installed[path].after,after=repo.blob(review,path);
    fail(sha(after)&&before!==after,'missing verifier '+path);
    update[path]={before,after};
  }
  exactChanges(repo.changes(release,base),update);
  return update;
}

// #103 installs the verifier on the shipped camera release. Only #102 may follow.
const release100='8de67650b8140509c00ab22fce080d72584db101';
const inboundHead='83edce67952b1287e557aedeef9e8534547b7d68';
const inboundFiles={
  'src/main.js':{before:'e6a0f42efa762e96f21bda86c946bc852e5484cb',after:'5220ffd5baa7abbb919074808b410f9d625fa670'},
  'src/render/possession.js':{before:'f65bb2a7be76e8593ebb313950d4540b10a0b017',after:'27bda2ede0127c0441a0cce6e0931c16a985e481'},
  'tests/possession.test.js':{before:'e098bf9eb4f724195ceda9d76c6d9a88d738a916',after:'c2175abc30820ad70f32759ab7e1fe538af049d2'}
};

function checkInbound(repo,base,expectedHead,tip='HEAD'){
  const installed=checkCamera(repo,'99a11c09fdeb762237ef20db61b11c6fc6e9b50f',
    '847fd753ab35d22c34b60ee3bbd1336e0e94a478',release100);
  fail(repo.tree(release100)==='fbb6b6e74ae52d0221e2af10c93767220c8e29e4','wrong #100 release tree');
  const update=checkVerifier(repo,base,expectedHead,release100,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(inboundHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===inboundHead&&
    source?.length===1&&source[0]===release100&&
    repo.tree(inboundHead)==='db32e13abc868ed83567323f3349da8734839330','wrong #102 ancestry or tree');
  exactChanges(repo.changes(release100,inboundHead),inboundFiles);
  exactChanges(repo.changes(base,tip),inboundFiles);
  return update;
}

// #105 installs the verifier on the inbound release. Only #104 may follow.
const release102='c41d6c6d84af68bbec659c09ac93761b82f5a0ad';
const contactHead='28930b21b02901cce9b5dd55edd4df20fd4c6282';
const contactFiles={
  'src/main.js':{before:'5220ffd5baa7abbb919074808b410f9d625fa670',after:'8cb3e988e66d336cfcd9fd0965ab3838995a4a8e'},
  'src/render/possession.js':{before:'27bda2ede0127c0441a0cce6e0931c16a985e481',after:'90c61277ecb4497e45030a7b7a067540ffbe5123'},
  'tests/possession.test.js':{before:'c2175abc30820ad70f32759ab7e1fe538af049d2',after:'ec9eaea62a7c9243a927814761533b810e05aa0d'}
};

function checkContact(repo,base,expectedHead,tip='HEAD'){
  const installed=checkInbound(repo,'36c3a46bcd9639e8657267fcec6ad90bf97e0790',
    '6324a0bc8ecb06753b8256c793960f66b6650c0d',release102);
  fail(repo.tree(release102)==='b6db07b383449734be98611fe8aa4fc95ead35b6','wrong #102 release tree');
  const update=checkVerifier(repo,base,expectedHead,release102,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(contactHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===contactHead&&
    source?.length===1&&source[0]===release102&&
    repo.tree(contactHead)==='a6253849ea54e20a6e6ded975373990253f5af47','wrong #104 ancestry or tree');
  exactChanges(repo.changes(release102,contactHead),contactFiles);
  exactChanges(repo.changes(base,tip),contactFiles);
  return update;
}

// #107 installs the verifier on the contact release. Only #106 may follow.
const release104='2c7c9973598b2ac06ee15a17251d87d2aaf38e02';
const chaseHead='3cc0a876ced27331f8cbe2639ed23bae63801f5b';
const chaseFiles={
  'src/main.js':{before:'8cb3e988e66d336cfcd9fd0965ab3838995a4a8e',after:'f300afecdff89f1e173c7f7a445082120c0ffd47'},
  'src/render/camera-tracking.js':{before:'8f3dd9d91275a0cbf6d84f303a87d8866db36e31',after:'e10f329526ce308436e89e97e78999fd3d3430a7'},
  'tests/camera-tracking.test.js':{before:'b039bf171dc4856ceee8f20e91d32610d7ddc1b9',after:'57c9feb2d3b7e76347b2c0a239cb299fefb81cfa'}
};

function checkChase(repo,base,expectedHead,tip='HEAD'){
  const installed=checkContact(repo,'5c95ed0c1c85b187882b4eef0cee92a85d8ce3d7',
    'e254307090281a8d1069437700a0756b883e9a4d',release104);
  fail(repo.tree(release104)==='30b37cd3668af43f03627d81e6570ad2d4e5dc06','wrong #104 release tree');
  const update=checkVerifier(repo,base,expectedHead,release104,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(chaseHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===chaseHead&&
    source?.length===1&&source[0]===release104&&
    repo.tree(chaseHead)==='6c229c9c0ea3167ac4a7bb077a212e6dd552d29f','wrong #106 ancestry or tree');
  exactChanges(repo.changes(release104,chaseHead),chaseFiles);
  exactChanges(repo.changes(base,tip),chaseFiles);
  return update;
}

// #109 installs the verifier on the rebound release. Only #108 may follow.
const release106='c64c9952925f79cf5645aa2ff009db87c55cb012';
const edgeHead='5d11b29a2ca2d3e41b7a020b3b5e13f9d48bf77f';
const edgeFiles={
  'src/render/possession.js':{before:'90c61277ecb4497e45030a7b7a067540ffbe5123',after:'f2ae69bdb497763648f04d70e2da05339f9f0025'}
};

function checkEdge(repo,base,expectedHead,tip='HEAD'){
  const installed=checkChase(repo,'5fb686e32b301bc35c8c1114a0d5e4991f87e294',
    'f31e98935328b4fbc00baadf397363703fab2428',release106);
  fail(repo.tree(release106)==='679d2d0e4a5eb59fd122beb9f4dc6ed0e27f92ea','wrong #106 release tree');
  const update=checkVerifier(repo,base,expectedHead,release106,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(edgeHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===edgeHead&&
    source?.length===1&&source[0]===release106&&
    repo.tree(edgeHead)==='ca39ecad4888d383c8aad8344baf9e3b342ecadc','wrong #108 ancestry or tree');
  exactChanges(repo.changes(release106,edgeHead),edgeFiles);
  exactChanges(repo.changes(base,tip),edgeFiles);
  return update;
}

// #111 installs the verifier on the ball outline release. Only #110 may follow.
const release108='d298328bde58ebac69a7c81d3541dbc5441899a3';
const windmillHead='5e26e926e22902b4d2f5d1cc2062f5d8560ada7f';
const windmillFiles={
  'src/main.js':{before:'f300afecdff89f1e173c7f7a445082120c0ffd47',after:'9bf38e70c9dd256282c1638c0193f77c7ba715db'}
};

function checkWindmill(repo,base,expectedHead,tip='HEAD'){
  const installed=checkEdge(repo,'7e62d481e318d94e0f25f15e1e9d23880ca60907',
    'c958ce70a2183d6862464ceb29649a434e6ad569',release108);
  fail(repo.tree(release108)==='5ca50b6e7af8b431e89f7714ff1cc0b70e1573a2','wrong #108 release tree');
  const update=checkVerifier(repo,base,expectedHead,release108,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(windmillHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===windmillHead&&
    source?.length===1&&source[0]===release108&&
    repo.tree(windmillHead)==='c7a7814c81a1e7219d6a5f449187bec82811c423','wrong #110 ancestry or tree');
  exactChanges(repo.changes(release108,windmillHead),windmillFiles);
  exactChanges(repo.changes(base,tip),windmillFiles);
  return update;
}

// #113 installs the verifier on Reed's windmill release. Only #112 may follow.
const release110='9e3417013549b209072b4d70cee76ad358538ae3';
const noxHead='48ac024ec32179b60fdb95175f4bdeda0ab384b6';
const noxFiles={
  'src/main.js':{before:'9bf38e70c9dd256282c1638c0193f77c7ba715db',after:'4f358821a9d4ff5c821f86012bfdd7358e5d9d22'}
};

function checkNox(repo,base,expectedHead,tip='HEAD'){
  const installed=checkWindmill(repo,'0e53bb7ff6cf99a85cb111e0f0946d524c24ef45',
    '0e8a0d709c7cc43c299eae4199a85f0a79eec8ee',release110);
  fail(repo.tree(release110)==='216b939d82380e3042ae13069756b0c60a0c0821','wrong #110 release tree');
  const update=checkVerifier(repo,base,expectedHead,release110,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(noxHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===noxHead&&
    source?.length===1&&source[0]===release110&&
    repo.tree(noxHead)==='b537c1debe7cf05e430a737b121a72d635012a49','wrong #112 ancestry or tree');
  exactChanges(repo.changes(release110,noxHead),noxFiles);
  exactChanges(repo.changes(base,tip),noxFiles);
  return update;
}

// #115 installs the verifier on Nox's shipped windmill. Only #114 may follow.
const release112='bb977684ca80aa3fdc25cc8449bf922c877239b6';
const netHead='454ea1dde17523e09cebc937bbf27c2b3a9ae457';
const netFiles={
  'src/main.js':{before:'4f358821a9d4ff5c821f86012bfdd7358e5d9d22',after:'0750767db672cfe468f1f7baae3b2b49d2bd8f7d'},
  'src/render/possession.js':{before:'f2ae69bdb497763648f04d70e2da05339f9f0025',after:'a968a5c47fc4135a41e7513ab04785b53cf88079'}
};

function checkNet(repo,base,expectedHead,tip='HEAD'){
  const installed=checkNox(repo,'522d369ea21449d0160adc4e19efef525d34a595',
    'd4d6b512eb2ab3d95e261c1f761cfe1ac5a72d24',release112);
  fail(repo.tree(release112)==='635a19d855246155d375b7e62a26d8a99e7c82d3','wrong #112 release tree');
  const update=checkVerifier(repo,base,expectedHead,release112,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(netHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===netHead&&
    source?.length===1&&source[0]===release112&&
    repo.tree(netHead)==='881687f0b01392e0183ce53295c702a492c5d2f4','wrong #114 ancestry or tree');
  exactChanges(repo.changes(release112,netHead),netFiles);
  exactChanges(repo.changes(base,tip),netFiles);
  return update;
}

// #117 installs the verifier on the shipped net release. Only #116 may follow.
const release114='3fc32f34eef83b3b6c7ebcc80ebf05d4ccb1be79';
const markerHead='822f0cdc6ed19b2308915cde2a3a8b6a18962c3b';
const markerFiles={
  'src/main.js':{before:'0750767db672cfe468f1f7baae3b2b49d2bd8f7d',after:'523a54330ab5a0ea7d06edbb162b0c6e0fcdf40d'},
  'src/render/possession.js':{before:'a968a5c47fc4135a41e7513ab04785b53cf88079',after:'ab97ec1823ff8572dede5214d6a0ed2c9e855788'}
};

function checkMarkers(repo,base,expectedHead,tip='HEAD'){
  const installed=checkNet(repo,'107c794dddfe61d7c089d34234343848b1e5dceb',
    '867b9060736127dafb29f9f3acdd0e75f60768b6',release114);
  fail(repo.tree(release114)==='e4d470c4c95b139af82643548b449a47a63d99d5','wrong #114 release tree');
  const update=checkVerifier(repo,base,expectedHead,release114,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(markerHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===markerHead&&
    source?.length===1&&source[0]===release114&&
    repo.tree(markerHead)==='3d59f1fde69653bd0ce38994962924cac43df2a5','wrong #116 ancestry or tree');
  exactChanges(repo.changes(release114,markerHead),markerFiles);
  exactChanges(repo.changes(base,tip),markerFiles);
  return update;
}

// #119 installs the verifier on the shipped player-marker release. Only #118 may follow.
const release116='16a49f52da5a4152c67a665fd962babbce069913';
const audioHead='35794370d03a2a6128e54bde6c3c690c6a494e40';
const audioFiles={
  'src/main.js':{before:'523a54330ab5a0ea7d06edbb162b0c6e0fcdf40d',after:'07ef1a05a4e9f54ba2752651c3abdd39b29f0a99'}
};

function checkAudio(repo,base,expectedHead,tip='HEAD'){
  const installed=checkMarkers(repo,'2edbc3e167d3795a1a7bec1d7a1ac8ccbfa988f4',
    'f0cad501f45aeaf51dd0632ee48c26ca98bb6338',release116);
  fail(repo.tree(release116)==='962a2309740ceaef6fa49896f6b8b1934cc17889','wrong #116 release tree');
  const update=checkVerifier(repo,base,expectedHead,release116,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(audioHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===audioHead&&
    source?.length===1&&source[0]===release116&&
    repo.tree(audioHead)==='2209cfde6c192176f96f88503a94bdfa18866f38','wrong #118 ancestry or tree');
  exactChanges(repo.changes(release116,audioHead),audioFiles);
  exactChanges(repo.changes(base,tip),audioFiles);
  return update;
}

// #121 installs the verifier on the shipped finish-audio release. Only #120 may follow.
const release118='142ed2d80536f87a6697ec88b1dbee25f4fe76f9';
const touchHead='1a8ac3c9635369c99c0e62de33d52129dd7bc3fe';
const touchFiles={
  'src/main.js':{before:'07ef1a05a4e9f54ba2752651c3abdd39b29f0a99',after:'de4a8fc3de362cd90b85f841b5bdb48eda686b03'}
};

function checkTouch(repo,base,expectedHead,tip='HEAD'){
  const installed=checkAudio(repo,'268579e5dbebc8a1645e53a35321c97bd0afcff4',
    '20e53520914ca013046346aff86cbe6e960e0306',release118);
  fail(repo.tree(release118)==='41e8824547beea3988f6c2873383203aa4ee18bd','wrong #118 release tree');
  const update=checkVerifier(repo,base,expectedHead,release118,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(touchHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===touchHead&&
    source?.length===1&&source[0]===release118&&
    repo.tree(touchHead)==='789c92bef1236462c7fdee13373a1e5f10bff700','wrong #120 ancestry or tree');
  exactChanges(repo.changes(release118,touchHead),touchFiles);
  exactChanges(repo.changes(base,tip),touchFiles);
  return update;
}

// #123 installs the verifier on the shipped touch steering release. Only #122 may follow.
const release120='4090b46823842d8eac2a7d847839067e7dbdc682';
const contestHead='6558a45c5dac34859485ba361640aa50cdc82363';
const contestFiles={
  'src/main.js':{before:'de4a8fc3de362cd90b85f841b5bdb48eda686b03',after:'7361f10d3846cf243d12cbad11f35eee67d5fb6a'},
  'src/render/jam-stage.js':{before:'4fd0e7a35965aa2d9f30e98884b2a21735f9a66f',after:'1bf7527996d433db7d8807718904301270ad7627'},
  'tests/jam-stage-projection.test.js':{before:'76b82f0899a19b15eaf58638eccc6d09782c10c1',after:'e5996d58396e46e67e9ace8f3db70d26d6398657'}
};

function checkContest(repo,base,expectedHead,tip='HEAD'){
  const installed=checkTouch(repo,'c0357a1410ad460634a1a182247f0d3ec00c6bc6',
    '66aba63913a49f44dd8c3696a728fab9076ccc05',release120);
  fail(repo.tree(release120)==='19c4eedfef9067d4df1c38414930396612465f0b','wrong #120 release tree');
  const update=checkVerifier(repo,base,expectedHead,release120,installed);
  if(base==='HEAD')return;

  const merge=repo.parents(tip),source=repo.parents(contestHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===contestHead&&
    source?.length===1&&source[0]===release120&&
    repo.tree(contestHead)==='61d613cfc6084cbffc6662d7383208f6c3b561fb','wrong #122 ancestry or tree');
  exactChanges(repo.changes(release120,contestHead),contestFiles);
  exactChanges(repo.changes(base,tip),contestFiles);
  return update;
}

// #125 installs the exact final-screen verifier on the shipped contest release.
const release122='0a1df2a778ad60b7603406e221960b93ba0ef346';
const finalHead='a418409eb445d2b022599a8ae33bdf882cf708e2';
const finalFiles={
  'index.html':{before:'de27c4e7b1b835e4da38e8dd23d128a8481bc6e1',after:'b3eabac91d36f871650db1bb02b19f1bb25d2930'},
  'src/main.js':{before:'7361f10d3846cf243d12cbad11f35eee67d5fb6a',after:'5a50d112292124979aa8ff161149c15aa5c0bd27'},
  'src/style.css':{before:'eebe32c23f64b97f9d32aa0d1ac3ccf424108ddf',after:'e29adb149864b3afe59a6b4e36a1ba9c70a3117d'}
};

function checkFinal(repo,base,expectedHead,tip='HEAD'){
  const installed=checkContest(repo,'f4e4d50335c31ce3024a7b6a8bd7e3f97b853af3',
    '65d045222ba63fa517941a657b973c7ef147c626',release122);
  fail(repo.tree(release122)==='640a5c2466b66bc1b586ee5c33d766186745fab0','wrong #122 release tree');
  const update=checkVerifier(repo,base,expectedHead,release122,installed);
  if(base==='HEAD')return;
  const merge=repo.parents(tip),source=repo.parents(finalHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===finalHead&&
    source?.length===1&&source[0]===release122&&
    repo.tree(finalHead)==='cc94cda6f0e45d3c216c452656b59b4c2c87e7a2','wrong #124 ancestry or tree');
  exactChanges(repo.changes(release122,finalHead),finalFiles);
  exactChanges(repo.changes(base,tip),finalFiles);
  return update;
}

// #127 installs the exact contact-audio verifier on the shipped final-screen release.
const release124='c6b18fc5561a19be0cb396a96fae0f9d6597145f';
const contactAudioHead='3625cd0992bff919a3647c7c0194de6eb140f0cf';
const contactAudioFiles={
  'src/main.js':{before:'5a50d112292124979aa8ff161149c15aa5c0bd27',after:'d12fd5731ac0182579d85d8d55a379b6532992f8'}
};

function checkContactAudio(repo,base,expectedHead,tip='HEAD'){
  const installed=checkFinal(repo,'b35857b749d94e184cf407be38760280a98fc4f2',
    '847fd5bc818df1f58bb228a053a5acc6418b4693',release124);
  fail(repo.tree(release124)==='44a0acd9bb7a4d24dc22ce61cb37f13142318991','wrong #124 release tree');
  const update=checkVerifier(repo,base,expectedHead,release124,installed);
  if(base==='HEAD')return;
  const merge=repo.parents(tip),source=repo.parents(contactAudioHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===contactAudioHead&&
    source?.length===1&&source[0]===release124&&
    repo.tree(contactAudioHead)==='1030584c92b21fae292d654e88e0d89863d8101f','wrong #126 ancestry or tree');
  exactChanges(repo.changes(release124,contactAudioHead),contactAudioFiles);
  exactChanges(repo.changes(base,tip),contactAudioFiles);
  return update;
}

// #129 installs the exact landscape-touch verifier on the shipped contact-audio release.
const release126='75c965e028d5c52f9cd0ab931d3f5f12eee68d89';
const landscapeHead='c8da929b94b068928ec1d5a0dcdf627c82766c05';
const landscapeFiles={
  'src/style.css':{before:'e29adb149864b3afe59a6b4e36a1ba9c70a3117d',after:'f53b4f324bce8e217a1125d2fb3a2714aac8f84f'}
};

function checkLandscape(repo,base,expectedHead,tip='HEAD'){
  const installed=checkContactAudio(repo,'c7bd168482bfed9e57d3e267224a41591fb79740',
    'a205eebebae26cd0acd931bddd229e5d88836764',release126);
  fail(repo.tree(release126)==='598dbc0e7af41cba71e2a0bf767c7d4051e83773','wrong #126 release tree');
  const update=checkVerifier(repo,base,expectedHead,release126,installed);
  if(base==='HEAD')return;
  const merge=repo.parents(tip),source=repo.parents(landscapeHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===landscapeHead&&
    source?.length===1&&source[0]===release126&&
    repo.tree(landscapeHead)==='daf53496b4587e9bb98a1b637ad37fddd8610872','wrong #128 ancestry or tree');
  exactChanges(repo.changes(release126,landscapeHead),landscapeFiles);
  exactChanges(repo.changes(base,tip),landscapeFiles);
  return update;
}

// #130 corrects the verifier's historical PR variable collision without changing game scope.
const installed129='37827cf14d3a1b09f596119085a00dca2d68f6cf';
const reviewed129='d16b0d71f990f36d9b576984fcba4a0b0f86c00b';
function checkLandscapeCorrected(repo,base,expectedHead,tip='HEAD'){
  const installed=checkContactAudio(repo,'c7bd168482bfed9e57d3e267224a41591fb79740',
    'a205eebebae26cd0acd931bddd229e5d88836764',release126);
  fail(repo.tree(release126)==='598dbc0e7af41cba71e2a0bf767c7d4051e83773','wrong #126 release tree');
  const prior=checkVerifier(repo,installed129,reviewed129,release126,installed);
  fail(repo.tree(installed129)==='3cd613b23c794c01d31e06140385b4b195da77cb','wrong #129 policy tree');
  const update=checkVerifier(repo,base,expectedHead,installed129,prior);
  if(base==='HEAD')return;
  const merge=repo.parents(tip),source=repo.parents(landscapeHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===landscapeHead&&
    source?.length===1&&source[0]===release126&&
    repo.tree(landscapeHead)==='daf53496b4587e9bb98a1b637ad37fddd8610872','wrong #128 ancestry or tree');
  exactChanges(repo.changes(release126,landscapeHead),landscapeFiles);
  exactChanges(repo.changes(base,tip),landscapeFiles);
  return update;
}

// #132 installs the exact runback verifier on the shipped, corrected landscape release.
const release128='d779e317b7b1fb8d599302cd7f9dbb8d370e2223';
const runbackHead='5a0dbab1e91d68154227f6e80b05548dea846680';
const runbackFiles={
 'index.html':{before:'b3eabac91d36f871650db1bb02b19f1bb25d2930',after:'093f1dc1dce4e86fa2b9663b72198a54699b95f9'},
 'src/main.js':{before:'d12fd5731ac0182579d85d8d55a379b6532992f8',after:'c61060415aea37f909fc2e1e869b4b2c1524caa3'},
 'src/style.css':{before:'f53b4f324bce8e217a1125d2fb3a2714aac8f84f',after:'8e49eb8ac795d041e74a896ddebf017a63b8f967'}
};
function checkRunback(repo,base,expectedHead,tip='HEAD'){
  const installed=checkLandscapeCorrected(repo,'45a7e340b849d3cbec3b22fd947a2733d5fb37b2',
    '1bb0bd5a6c7067a12f71ae2a6f6e929a1de48fcb',release128);
  fail(repo.tree(release128)==='8aac1ab07ef61ea1bea8a8244fcd53d0f907ee8b','wrong #128 corrected release tree');
  const update=checkVerifier(repo,base,expectedHead,release128,installed);
  if(base==='HEAD')return;
  const merge=repo.parents(tip),source=repo.parents(runbackHead);
  fail(merge?.length===2&&merge[0]===base&&merge[1]===runbackHead&&
    source?.length===1&&source[0]===release128&&
    repo.tree(runbackHead)==='ee720ef37ac259fa78819ec5071ffdc29964c448','wrong #131 ancestry or tree');
  exactChanges(repo.changes(release128,runbackHead),runbackFiles);
  exactChanges(repo.changes(base,tip),runbackFiles);
  return update;
}

// #134 installs the exact visual contact verifier on the shipped runback release.
const release131='1593375fdc0c18ccf9828e49ddfcf71cf3f87d56';
const contactVisualHead='05a6288ba2de8eae09cdfd3c9fca8bc215de7871';
const contactVisualFiles={
 'src/main.js':{before:'c61060415aea37f909fc2e1e869b4b2c1524caa3',after:'1fea549e84e61e27b2ff181eea710c9139a8c65f'}
};
function checkContactVisual(repo,base,expectedHead,tip='HEAD'){
 const installed=checkRunback(repo,'c7d994813afd3cffff422d9c5b47ab97619be510',
   '9f2d6b094aedbda16e385f37f41caceb82293565',release131);
 fail(repo.tree(release131)==='1f8444fceef3beb29d302e2754d7c9efdfaaf57a','wrong #131 release tree');
 const update=checkVerifier(repo,base,expectedHead,release131,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(contactVisualHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===contactVisualHead&&source?.length===1&&source[0]===release131&&
   repo.tree(contactVisualHead)==='618f44cad25e93086a43765e085e30d5e059c9fc','wrong #133 ancestry or tree');
 exactChanges(repo.changes(release131,contactVisualHead),contactVisualFiles);
 exactChanges(repo.changes(base,tip),contactVisualFiles);
 return update;
}

// #136 installs the exact named contact verifier on the shipped contact visual release.
const release133='21a8c702b2f674c6648d5f0727414894b616d8df';
const contactIdentityHead='a5a5201246b1fb271120153c6355223c62b9bee9';
const contactIdentityFiles={
 'src/main.js':{before:'1fea549e84e61e27b2ff181eea710c9139a8c65f',after:'e2821390bcaa0c546747c49adb9246faf46f35d2'}
};
function checkContactIdentity(repo,base,expectedHead,tip='HEAD'){
 const installed=checkContactVisual(repo,'ea2b8ebd12ca0557deb6f32f7bb2a372de4a23b8',
   '8d17512e1e6e051204a99aaaa99775ca6ec50a97',release133);
 fail(repo.tree(release133)==='63beafb4dbd7d19953995ca3a764583f6836535c','wrong #133 release tree');
 const update=checkVerifier(repo,base,expectedHead,release133,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(contactIdentityHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===contactIdentityHead&&source?.length===1&&source[0]===release133&&
   repo.tree(contactIdentityHead)==='1a6549a042856eee93620007415cb295ade99768','wrong #135 ancestry or tree');
 exactChanges(repo.changes(release133,contactIdentityHead),contactIdentityFiles);
 exactChanges(repo.changes(base,tip),contactIdentityFiles);
 return update;
}

// #138 installs the exact runback-series verifier on the shipped contact identity release.
const release135='1cb711dd6bb4c1e189fdc154c83207b75a22c74b';
const seriesHead='33feaa21a6337a2f739f40160f28c50d320718ad';
const seriesFiles={
 'src/main.js':{before:'e2821390bcaa0c546747c49adb9246faf46f35d2',after:'59f120abc74ee6edc2f7dbbd6e96ca3aa4e97de6'}
};
function checkSeries(repo,base,expectedHead,tip='HEAD'){
 const installed=checkContactIdentity(repo,'3af4b1a3854ade29f4e4abbb24cb2549c7d23927',
   'a365174530790eeb390ff6afd9c8418ae0d0f696',release135);
 fail(repo.tree(release135)==='2655eb4d78877f38075d2d84b6560c723ec2153e','wrong #135 release tree');
 const update=checkVerifier(repo,base,expectedHead,release135,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(seriesHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===seriesHead&&source?.length===1&&source[0]===release135&&
   repo.tree(seriesHead)==='61390a086cca963c3c8fbcf4bb0e1d5e82a393ce','wrong #137 ancestry or tree');
 exactChanges(repo.changes(release135,seriesHead),seriesFiles);
 exactChanges(repo.changes(base,tip),seriesFiles);
 return update;
}

// #140 installs exact loose-ball contrast scope on shipped series release.
const release137='43fbdc95a8fd3bcc466145348b41a51f8fa6c73e';
const looseContrastHead='2dc2e5c2279e9509ed7bb0b71f0fec7c8bc8e534';
const looseContrastFiles={
 'src/main.js':{before:'59f120abc74ee6edc2f7dbbd6e96ca3aa4e97de6',after:'7a381f99d9837887d0bcca20842a6ff9cca9df75'}
};
function checkLooseContrast(repo,base,expectedHead,tip='HEAD'){
 const installed=checkSeries(repo,'5b36e10b497e9f3c7e25a6680ee3929bf25bcb89',
   'bdefecc9ba1db40e524ea5a663eabd8455fcb483',release137);
 fail(repo.tree(release137)==='35b19e17978b4aea856b17f54d48aef3d973ee7c','wrong #137 release tree');
 const update=checkVerifier(repo,base,expectedHead,release137,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(looseContrastHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===looseContrastHead&&source?.length===1&&source[0]===release137&&
   repo.tree(looseContrastHead)==='7348fec19f3e5bcdc4cb0557fd3455e88c1c7e65','wrong #139 ancestry or tree');
 exactChanges(repo.changes(release137,looseContrastHead),looseContrastFiles);
 exactChanges(repo.changes(base,tip),looseContrastFiles);
 return update;
}

// #142 installs exact series-championship scope on shipped loose-ball contrast.
const release139='b5eccea34cb52fd87cf7cca4149f1db7a173f7f1';
const championshipHead='93101cf87536c99b80458ba1eba19a2b88f0205e';
const championshipFiles={
 'src/main.js':{before:'7a381f99d9837887d0bcca20842a6ff9cca9df75',after:'4ceb294f1c498715a2855db0e3acf6edbb0e5e8d'}
};
function checkChampionship(repo,base,expectedHead,tip='HEAD'){
 const installed=checkLooseContrast(repo,'d009c32bedf175ec49123044e983e15f4ed3a679',
   '506d41fc1d4e9e5596c28f1f9b64adcd4a0b6b55',release139);
 fail(repo.tree(release139)==='14fcbbd9471b2d53006b56bb869021e2b5033951','wrong #139 release tree');
 const update=checkVerifier(repo,base,expectedHead,release139,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(championshipHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===championshipHead&&source?.length===1&&source[0]===release139&&
   repo.tree(championshipHead)==='7f97c91f69426daf9e6ad3079134ba2be0e0e4c2','wrong #141 ancestry or tree');
 exactChanges(repo.changes(release139,championshipHead),championshipFiles);
 exactChanges(repo.changes(base,tip),championshipFiles);
 return update;
}

// #144 installs exact shot-timing scope on shipped championship.
const release141='615b899c01fad3c8ae277687eda13a971be58b08';
const shotTimingHead='28e6d8808055539ae08aa887a2c330e3f2d3f1d7';
const shotTimingFiles={
 'src/render/possession.js':{before:'ab97ec1823ff8572dede5214d6a0ed2c9e855788',after:'1627a77e2552afd596febc18257b4b6495720988'}
};
function checkShotTiming(repo,base,expectedHead,tip='HEAD'){
 const installed=checkChampionship(repo,'72a175be663b3c59e0a3a428009d4b7c2787c25e',
   '5dbcfde59953bbeebd8257f1a7f8f362aa68bf4d',release141);
 fail(repo.tree(release141)==='d80c68dfa297b9437e5c30208604e1a472a0eced','wrong #141 release tree');
 const update=checkVerifier(repo,base,expectedHead,release141,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(shotTimingHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===shotTimingHead&&source?.length===1&&source[0]===release141&&
   repo.tree(shotTimingHead)==='b5d92080aa0352a289f4e7c042c46b1b78e0998b','wrong #143 ancestry or tree');
 exactChanges(repo.changes(release141,shotTimingHead),shotTimingFiles);
 exactChanges(repo.changes(base,tip),shotTimingFiles);
 return update;
}

// #146 installs exact teammate-spacing scope on shipped shot timing.
const release143='becd690530b23a93336176d3f110135b24db461b';
const teammateSpacingHead='1f974ad6913df0764e0f4a827b73a0c2dd242178';
const teammateSpacingFiles={
 'src/core/ai.js':{before:'9746bb4e93d47c501b8627ff809be2e048f2a8c0',after:'ddd5be340b42baf1339e30bb1d9af51ec6e68ecd'}
};
function checkTeammateSpacing(repo,base,expectedHead,tip='HEAD'){
 const installed=checkShotTiming(repo,'38fbf61edd2995753b344fb3ac5f14e46f882cbd',
   '431330389c9e40b62a66b7949b5fe7c1ccd7c403',release143);
 fail(repo.tree(release143)==='e7dc6c7471649abb05ae34621040e153fa073a15','wrong #143 release tree');
 const update=checkVerifier(repo,base,expectedHead,release143,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(teammateSpacingHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===teammateSpacingHead&&source?.length===1&&source[0]===release143&&
   repo.tree(teammateSpacingHead)==='1de9e1f7130734dffd7314722017d20eecce0c39','wrong #145 ancestry or tree');
 exactChanges(repo.changes(release143,teammateSpacingHead),teammateSpacingFiles);
 exactChanges(repo.changes(base,tip),teammateSpacingFiles);
 return update;
}

// #148 installs exact offscreen teammate marker scope on shipped spacing.
const release145='567fe6fa6686db98b844a7ff6fedb59545bdf301';
const offscreenTeammateHead='9784f94e02298f76155bba44602f33f0db43cbd1';
const offscreenTeammateFiles={
 'src/main.js':{before:'4ceb294f1c498715a2855db0e3acf6edbb0e5e8d',after:'da938a7f1a285751c5d26a6f0eef7f40522b6ce5'}
};
function checkOffscreenTeammate(repo,base,expectedHead,tip='HEAD'){
 const installed=checkTeammateSpacing(repo,'178af53a2cbd7b4b91626fd4b3a845c6be7c89eb',
   '984cfc7b36eeec02c650f59ab76191e48678fd04',release145);
 fail(repo.tree(release145)==='bd46f8d79438af0a7225a3c7b2a85eccac79fec2','wrong #145 release tree');
 const update=checkVerifier(repo,base,expectedHead,release145,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(offscreenTeammateHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===offscreenTeammateHead&&source?.length===1&&source[0]===release145&&
   repo.tree(offscreenTeammateHead)==='d456e94166d70f987d19b022321c4a540fb23b0b','wrong #147 ancestry or tree');
 exactChanges(repo.changes(release145,offscreenTeammateHead),offscreenTeammateFiles);
 exactChanges(repo.changes(base,tip),offscreenTeammateFiles);
 return update;
}

// #150 installs exact possession regain confirmation scope on shipped offscreen teammate.
const release147='c0e72f152930798fd2170fdea32c4e8ab3a70b9e';
const possessionRegainHead='13fd4cd3a6c4ad7c79f679024360d0ef9759fc04';
const possessionRegainFiles={
 'src/main.js':{before:'da938a7f1a285751c5d26a6f0eef7f40522b6ce5',after:'ca291e3b275cf849105c69c8efada4e0a1de988f'}
};
function checkPossessionRegain(repo,base,expectedHead,tip='HEAD'){
 const installed=checkOffscreenTeammate(repo,'bf2871c5d959fcecac51b9f284f41d93fe27915b',
   '61d9dd123d3f7267bd077263b80d8e343bf6e80f',release147);
 fail(repo.tree(release147)==='c74da6a6a0063e1720f36ebd035ef22d3fa4ea89','wrong #147 release tree');
 const update=checkVerifier(repo,base,expectedHead,release147,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(possessionRegainHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===possessionRegainHead&&source?.length===1&&source[0]===release147&&
   repo.tree(possessionRegainHead)==='cd75ddcc6244fd602ec6082a30429981bc4b3fc2','wrong #149 ancestry or tree');
 exactChanges(repo.changes(release147,possessionRegainHead),possessionRegainFiles);
 exactChanges(repo.changes(base,tip),possessionRegainFiles);
 return update;
}

// #152 installs exact airborne loose-ball floor anchor scope on shipped possession regain.
const release149='3cc7ae0efac37d7ca874da1372800f6ff44927cb';
const airborneLooseFloorHead='f8ef6381896bbb621f2fc022ec94d122e19a7f7a';
const airborneLooseFloorFiles={
 'src/main.js':{before:'ca291e3b275cf849105c69c8efada4e0a1de988f',after:'574f34341a79504bf899ba078923c502a09e1e37'}
};
function checkAirborneLooseFloor(repo,base,expectedHead,tip='HEAD'){
 const installed=checkPossessionRegain(repo,'aba06cf23ad51e03c56536d8a251444e8fc47635',
   'a9f07093c35bf679cd5c0eecda90f78852bba528',release149);
 fail(repo.tree(release149)==='5927686fe55c3f0b4a00979dbfca65e99686a072','wrong #149 release tree');
 const update=checkVerifier(repo,base,expectedHead,release149,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(airborneLooseFloorHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===airborneLooseFloorHead&&source?.length===1&&source[0]===release149&&
   repo.tree(airborneLooseFloorHead)==='46245b2ba87ba0968a3dcb4ef7af3b8d405bd632','wrong #151 ancestry or tree');
 exactChanges(repo.changes(release149,airborneLooseFloorHead),airborneLooseFloorFiles);
 exactChanges(repo.changes(base,tip),airborneLooseFloorFiles);
 return update;
}

// #154 installs exact shot-window-audio scope on shipped airborne loose floor.
const release151='3f01fc554980cb346ff3bc983a441a79a59adc8e';
const shotWindowAudioHead='270c05e60688138e662ead9ea7966ea449728a06';
const shotWindowAudioFiles={
 'src/main.js':{before:'574f34341a79504bf899ba078923c502a09e1e37',after:'73687f65797a7f1de5e9a500eb618cb3543305d1'}
};
function checkShotWindowAudio(repo,base,expectedHead,tip='HEAD'){
 const installed=checkAirborneLooseFloor(repo,'0a33c7c40d79d32398b1fa0b2cc6d9b2eab7f2d8',
   'ddd54cdb89c83a32a5d86605949e1bf1e7df11b3',release151);
 fail(repo.tree(release151)==='92fbdff313e6ef29b1bcecead63adc4c604e7118','wrong #151 release tree');
 const update=checkVerifier(repo,base,expectedHead,release151,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(shotWindowAudioHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===shotWindowAudioHead&&source?.length===1&&source[0]===release151&&
   repo.tree(shotWindowAudioHead)==='4f47c0c277373a3b0a22e36468e7ba5634b9421d','wrong #153 ancestry or tree');
 exactChanges(repo.changes(release151,shotWindowAudioHead),shotWindowAudioFiles);
 exactChanges(repo.changes(base,tip),shotWindowAudioFiles);
 return update;
}

// #156 installs exact clutch-cpu scope on shipped shot-window audio.
const release153='a61c88dd1beac383b0ddabaa5e65ea81dd57c793';
const clutchCpuHead='6478f670e6a617cdd5c9ec7b82ae8fe2605b6740';
const clutchCpuFiles={
 'src/core/ai.js':{before:'ddd5be340b42baf1339e30bb1d9af51ec6e68ecd',after:'382adb4f62e237ad12a28d366282abc0f29624ca'}
};
function checkClutchCpu(repo,base,expectedHead,tip='HEAD'){
 const installed=checkShotWindowAudio(repo,'8e2c97f19320b757e4109a85b017f26f85cda487',
   'c4994b386a8faa0db5b2d9a55ef2c17546b26ac4',release153);
 fail(repo.tree(release153)==='9f2c4527f9d8e34f5882c02db8c40197f5258b3f','wrong #153 release tree');
 const update=checkVerifier(repo,base,expectedHead,release153,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(clutchCpuHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===clutchCpuHead&&source?.length===1&&source[0]===release153&&
   repo.tree(clutchCpuHead)==='2de5d92c6b6c936e59da6a1aeb7fd9b3d4b2fc48','wrong #155 ancestry or tree');
 exactChanges(repo.changes(release153,clutchCpuHead),clutchCpuFiles);
 exactChanges(repo.changes(base,tip),clutchCpuFiles);
 return update;
}

// #158 installs exact low-clock display scope on shipped clutch CPU.
const release155='bd41c42248d5b4e07685c01fa75ac7574fa77566';
const decimalClockHead='86e5d1e6ce8ea5a7df93f7ccba170e03c496445f';
const decimalClockFiles={
 'src/main.js':{before:'73687f65797a7f1de5e9a500eb618cb3543305d1',after:'2ce100b41a8761a615ee1219b46cc24196fd6460'},
 'src/render/possession.js':{before:'1627a77e2552afd596febc18257b4b6495720988',after:'5820766dc14ac711d194569d73e4d3108820d42f'}
};
function checkDecimalClock(repo,base,expectedHead,tip='HEAD'){
 const installed=checkClutchCpu(repo,'185b1ec849804d156828b82dc97af5a83c85f496',
   'aa8ee6e7af0909c9e46c85093e4cc89f60728ac3',release155);
 fail(repo.tree(release155)==='d1b193f9604b79fd9334f8f4c3bf770d78417dbc','wrong #155 release tree');
 const update=checkVerifier(repo,base,expectedHead,release155,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(decimalClockHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===decimalClockHead&&source?.length===1&&source[0]===release155&&
   repo.tree(decimalClockHead)==='c6a4ac617aec3fcbb8ea14edfde9e9546723b328','wrong #157 ancestry or tree');
 exactChanges(repo.changes(release155,decimalClockHead),decimalClockFiles);
 exactChanges(repo.changes(base,tip),decimalClockFiles);
 return update;
}

// #160 installs exact deadline audio scope on shipped decimal clocks.
const release157='1bd351adb3735052b73318ff706905052c7258d6';
const deadlineAudioHead='4002b24233b63157cc97e00201283ad30a6c0ac2';
const deadlineAudioFiles={
 'src/main.js':{before:'2ce100b41a8761a615ee1219b46cc24196fd6460',after:'3fd1bf33a05eace577796b2f866995da29e1ea90'}
};
function checkDeadlineAudio(repo,base,expectedHead,tip='HEAD'){
 const installed=checkDecimalClock(repo,'136bcf61ca7dd32e547d5b6186b813de52f14573',
   'a6f62ed503cda3ad3768939d8aa1c950bc7f8bc6',release157);
 fail(repo.tree(release157)==='e8bc4528f6abebcddcd112d60c30de234be6a9fe','wrong #157 release tree');
 const update=checkVerifier(repo,base,expectedHead,release157,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(deadlineAudioHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===deadlineAudioHead&&source?.length===1&&source[0]===release157&&
   repo.tree(deadlineAudioHead)==='51a08191d59899a83cc6dab07d69d788f566d686','wrong #159 ancestry or tree');
 exactChanges(repo.changes(release157,deadlineAudioHead),deadlineAudioFiles);
 exactChanges(repo.changes(base,tip),deadlineAudioFiles);
 return update;
}

// #162 installs exact pass clock scope on shipped deadline audio.
const release159='b748785483c8bd0e6382a7815e5ba41a395d44f3';
const passClockHead='d648337e7f2b7223df2db167c08e93c85ffaef7f';
const passClockFiles={
 'src/core/simulation.js':{before:'90986d34c6dba69f980ee632bb98ac1a02e858d7',after:'a406a8d65ebb98a06b57d4d976764834f4a410d6'}
};
function checkPassClock(repo,base,expectedHead,tip='HEAD'){
 const installed=checkDeadlineAudio(repo,'b069eabd1698acc8e5ebdca7fdca88a5c8465119',
   '98ccdaf3190388769f4e4d2cef1d8dabe4721de1',release159);
 fail(repo.tree(release159)==='54b35d20f256cc0d277bfe983cc84d4684445d40','wrong #159 release tree');
 const update=checkVerifier(repo,base,expectedHead,release159,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(passClockHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===passClockHead&&source?.length===1&&source[0]===release159&&
   repo.tree(passClockHead)==='66fb0d880b685413eeac10822cfe6b3ada97169d','wrong #161 ancestry or tree');
 exactChanges(repo.changes(release159,passClockHead),passClockFiles);
 exactChanges(repo.changes(base,tip),passClockFiles);
 return update;
}

// #164 installs exact late possession shot scope on shipped pass clock.
const release161='d834e7348b1abb6c1c7df38b30d1cf9823c085a6';
const latePossessionShotHead='254a08434e8d35c61f73842114f2caa01ed3b152';
const latePossessionShotFiles={
 'src/core/ai.js':{before:'382adb4f62e237ad12a28d366282abc0f29624ca',after:'50960fc1bc745ab21ad4d5cede03f7bca283f4cf'}
};
function checkLatePossessionShot(repo,base,expectedHead,tip='HEAD'){
 const installed=checkPassClock(repo,'e6b0791ee3dabc99e19a055f3b51bb07c3a2e3a7',
   '392d28f44a6fccc333bc9454368ba8157a89421d',release161);
 fail(repo.tree(release161)==='5883e8be9ef0565f98e8c48dedf37dfc948f81e8','wrong #161 release tree');
 const update=checkVerifier(repo,base,expectedHead,release161,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(latePossessionShotHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===latePossessionShotHead&&source?.length===1&&source[0]===release161&&
   repo.tree(latePossessionShotHead)==='f33df08d806ce1a114c889c251c95aa609a728f5','wrong #163 ancestry or tree');
 exactChanges(repo.changes(release161,latePossessionShotHead),latePossessionShotFiles);
 exactChanges(repo.changes(base,tip),latePossessionShotFiles);
 return update;
}

// #166 installs exact deep-shot framing scope on shipped late possession shot.
const release163='8fc402daa190f514943a7ca92a83fdc19a336f05';
const deepShotFrameHead='0cea30b7d8204e99c03858706c5eadb63d9bd816';
const deepShotFrameFiles={
 'src/main.js':{before:'3fd1bf33a05eace577796b2f866995da29e1ea90',after:'a722b0cda59108c8e2290c1194aaba884a904aeb'},
 'src/render/jam-stage.js':{before:'1bf7527996d433db7d8807718904301270ad7627',after:'6d24d328097470485d5ee9e7a34671f1a887506a'}
};
function checkDeepShotFrame(repo,base,expectedHead,tip='HEAD'){
 const installed=checkLatePossessionShot(repo,'24fe19892e78ddc49adb356196833d78f554c8e0',
   'e007bbf501af7c206a87fc30fb69bae8a16cc9ab',release163);
 fail(repo.tree(release163)==='32155892c2b90a5d1fc86cebe21cde7a26d9d266','wrong #163 release tree');
 const update=checkVerifier(repo,base,expectedHead,release163,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(deepShotFrameHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===deepShotFrameHead&&source?.length===1&&source[0]===release163&&
   repo.tree(deepShotFrameHead)==='5aee34ad926580e26efeb7ba70906d2aa385a74b','wrong #165 ancestry or tree');
 exactChanges(repo.changes(release163,deepShotFrameHead),deepShotFrameFiles);
 exactChanges(repo.changes(base,tip),deepShotFrameFiles);
 return update;
}

// #168 installs exact clutch-score-selection scope on shipped deep-shot framing.
const release165='e02e4c3ec66b39f9107195a0d4df6ce13ca94150';
const clutchScoreSelectionHead='f4dc224158ca2a0c3f20283b743c209b0f511bf3';
const clutchScoreSelectionFiles={
 'src/core/ai.js':{before:'50960fc1bc745ab21ad4d5cede03f7bca283f4cf',after:'0bc37e24f42402616448f55db3572e355bacd521'}
};
function checkClutchScoreSelection(repo,base,expectedHead,tip='HEAD'){
 const installed=checkDeepShotFrame(repo,'476c2de2b2aed57b999845204b59e6228ac170f3',
   '7cf64a481f95bd23801ccbe39a971af2fbe78ddd',release165);
 fail(repo.tree(release165)==='827262fd39e0ec93b99091ac72495a500d990ccf','wrong #165 release tree');
 const update=checkVerifier(repo,base,expectedHead,release165,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(clutchScoreSelectionHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===clutchScoreSelectionHead&&source?.length===1&&source[0]===release165&&
   repo.tree(clutchScoreSelectionHead)==='6b2d6298ba9f510680841fd6fdca7d96a98e8370','wrong #167 ancestry or tree');
 exactChanges(repo.changes(release165,clutchScoreSelectionHead),clutchScoreSelectionFiles);
 exactChanges(repo.changes(base,tip),clutchScoreSelectionFiles);
 return update;
}

// #170 installs exact clutch-contested-gather scope on shipped clutch score selection.
const release167='81758518d4b56de3e5fcc906bcd8abd8a5c6b0f4';
const clutchContestedGatherHead='5aa77aa55203e73de50dc0a2b3082d9d1f1fd2b5';
const clutchContestedGatherFiles={
 'src/core/ai.js':{before:'0bc37e24f42402616448f55db3572e355bacd521',after:'77d3ca63bb2ea9caf1694ea0eb9ed89672ef96f4'}
};
function checkClutchContestedGather(repo,base,expectedHead,tip='HEAD'){
 const installed=checkClutchScoreSelection(repo,'edda1c7fd8d086827c4de760cafd007a464241f8',
   '1fc601280f47c8a3c913b3415da8b30bf1a52843',release167);
 fail(repo.tree(release167)==='2300d6bf19cda8b49f9f3f50ae80bdc11bc308e4','wrong #167 release tree');
 const update=checkVerifier(repo,base,expectedHead,release167,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(clutchContestedGatherHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===clutchContestedGatherHead&&source?.length===1&&source[0]===release167&&
   repo.tree(clutchContestedGatherHead)==='ca911b72383250946f7dd9925d8d418f09802a99','wrong #169 ancestry or tree');
 exactChanges(repo.changes(release167,clutchContestedGatherHead),clutchContestedGatherFiles);
 exactChanges(repo.changes(base,tip),clutchContestedGatherFiles);
 return update;
}

// #172 installs exact pressure-outlet-pass scope on shipped clutch contested gather.
const release169='23bfac1df0f699c0f241967bcd5824315a3ec39c';
const pressureOutletPassHead='c4a3241281a40fb5316947ecf2e2aae8548afaef';
const pressureOutletPassFiles={
 'src/core/ai.js':{before:'77d3ca63bb2ea9caf1694ea0eb9ed89672ef96f4',after:'1a7e9a90d919de995ef432b4e46fd984780f1187'}
};
function checkPressureOutletPass(repo,base,expectedHead,tip='HEAD'){
 const installed=checkClutchContestedGather(repo,'edce39e762ab5805ee48b54ad0f69512b8eb080d',
   '997ad64e0c1aff3f634ef502b9f85436966961fe',release169);
 fail(repo.tree(release169)==='8b1f46daaaa752767d251e9f0df4cc5632042718','wrong #169 release tree');
 const update=checkVerifier(repo,base,expectedHead,release169,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(pressureOutletPassHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===pressureOutletPassHead&&source?.length===1&&source[0]===release169&&
   repo.tree(pressureOutletPassHead)==='8d27199b5ef165ff457f84a1edf543c99731a07a','wrong #171 ancestry or tree');
 exactChanges(repo.changes(release169,pressureOutletPassHead),pressureOutletPassFiles);
 exactChanges(repo.changes(base,tip),pressureOutletPassFiles);
 return update;
}

// #174 installs exact jumper-gather-brake scope on shipped pressure outlet pass.
const release171='aa5506c2ef9c7d1a26e9dd9b634f082373b23c58';
const jumperGatherBrakeHead='5848078e6ef12eafd733f30e554abc3f541ce618';
const jumperGatherBrakeFiles={
 'src/core/ai.js':{before:'1a7e9a90d919de995ef432b4e46fd984780f1187',after:'7b0e0e17553b725a95a0f64e692e3a83580a0bc1'}
};
function checkJumperGatherBrake(repo,base,expectedHead,tip='HEAD'){
 const installed=checkPressureOutletPass(repo,'e5c6bc04cea21908c3ee11bea3a2863f398a64a1',
   '1a5904abac68ea8dd6a23a9ebaa5a9607cb4c682',release171);
 fail(repo.tree(release171)==='0f7cfd12af88b09e20c34bdae6c2b02f45a61f73','wrong #171 release tree');
 const update=checkVerifier(repo,base,expectedHead,release171,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(jumperGatherBrakeHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===jumperGatherBrakeHead&&source?.length===1&&source[0]===release171&&
   repo.tree(jumperGatherBrakeHead)==='d27a182fcd4d35f87ca94a9e5defd16d184feb52','wrong #173 ancestry or tree');
 exactChanges(repo.changes(release171,jumperGatherBrakeHead),jumperGatherBrakeFiles);
 exactChanges(repo.changes(base,tip),jumperGatherBrakeFiles);
 return update;
}

// #176 installs exact coordinated defensive switching scope on shipped jumper gather brake.
const release173='33fd3382476aa0c6ad7eef48609310a27e7222f4';
const defensiveSwitchesHead='7cb11146392069658275077c28035ee8ad5bd23b';
const defensiveSwitchesFiles={
 'src/core/ai.js':{before:'7b0e0e17553b725a95a0f64e692e3a83580a0bc1',after:'7bb6f87bd2bdd1143601a8a3b9a0cdfc9a679a3d'}
};
function checkDefensiveSwitches(repo,base,expectedHead,tip='HEAD'){
 const installed=checkJumperGatherBrake(repo,'e1f2f0fe28e275ad2f2ee218c80601c3ecb74929',
   '690b666e8528b1c40180a5de8715ff26b28ef3fa',release173);
 fail(repo.tree(release173)==='69eed59a48ebc1689cbd6cd27cf88cb54ff2457a','wrong #173 release tree');
 const update=checkVerifier(repo,base,expectedHead,release173,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(defensiveSwitchesHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===defensiveSwitchesHead&&source?.length===1&&source[0]===release173&&
   repo.tree(defensiveSwitchesHead)==='f83d96cd0e4939f39b98c7991a3a80f812618249','wrong #175 ancestry or tree');
 exactChanges(repo.changes(release173,defensiveSwitchesHead),defensiveSwitchesFiles);
 exactChanges(repo.changes(base,tip),defensiveSwitchesFiles);
 return update;
}

// #178 installs exact CPU rim-closeout scope on shipped coordinated defense.
const release175='b58e4689ac09c084f096024778e6be2b1f8e0f74';
const rimCloseoutHead='d2900a01babe9f4efd739c3cb71a2f60ffc9fa34';
const rimCloseoutFiles={
 'src/core/ai.js':{before:'7bb6f87bd2bdd1143601a8a3b9a0cdfc9a679a3d',after:'0927a26afff649058b8aa7a986789c50f2ee38a7'}
};
function checkRimCloseout(repo,base,expectedHead,tip='HEAD'){
 const installed=checkDefensiveSwitches(repo,'b7811d11fc8984b3500cefa20d5f66b6e8a981f3',
   '8c8b5dfc96bcacf394a81135f92fb4d1cc26f530',release175);
 fail(repo.tree(release175)==='2a5c2add8c3dce90db480dec157fe964a079e308','wrong #175 release tree');
 const update=checkVerifier(repo,base,expectedHead,release175,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(rimCloseoutHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===rimCloseoutHead&&source?.length===1&&source[0]===release175&&
   repo.tree(rimCloseoutHead)==='180059b3ab02ea99ea945f5f0dcb65d926ba7cda','wrong #177 ancestry or tree');
 exactChanges(repo.changes(release175,rimCloseoutHead),rimCloseoutFiles);
 exactChanges(repo.changes(base,tip),rimCloseoutFiles);
 return update;
}

// #180 installs exact carrier turn-response scope on shipped rim closeouts.
const release177='03d21ee3f36215a9086b4d63ed04a343994448be';
const carrierTurnHead='c796af99bd5ea5eadde5cb44186b7c8f18fe80a1';
const carrierTurnFiles={
 'src/core/simulation.js':{before:'a406a8d65ebb98a06b57d4d976764834f4a410d6',after:'bd3c4820759852de9362c63ddeb6701a4b9e49f0'}
};
function checkCarrierTurn(repo,base,expectedHead,tip='HEAD'){
 const installed=checkRimCloseout(repo,'fe1f3078190a4d463613c4b1bb56b9daec7c0fa2',
   'cb8d1b4223983ad038783a9083ee8267ab666dff',release177);
 fail(repo.tree(release177)==='c442724d31fbf1e88615c0480a1dc5637bfa5056','wrong #177 release tree');
 const update=checkVerifier(repo,base,expectedHead,release177,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(carrierTurnHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===carrierTurnHead&&source?.length===1&&source[0]===release177&&
   repo.tree(carrierTurnHead)==='a07667185261450714de8283363ee606322b04a8','wrong #179 ancestry or tree');
 exactChanges(repo.changes(release177,carrierTurnHead),carrierTurnFiles);
 exactChanges(repo.changes(base,tip),carrierTurnFiles);
 return update;
}

// #182 installs exact blocked-dunk deflection rendering scope.
const release179='2179fc0c9b1b7a06a22b45b4284a27d01023a767';
const deflectionTrailHead='bcd64da6a4288d7a9d2cf6dce7977142de82329f';
const deflectionTrailFiles={
 'src/main.js':{before:'a722b0cda59108c8e2290c1194aaba884a904aeb',after:'3dfedcc6235cf46d0e35f8624084450699445a8b'}
};
function checkDeflectionTrail(repo,base,expectedHead,tip='HEAD'){
 const installed=checkCarrierTurn(repo,'8e675f5feeaa0502b81b33d1dfd01cf76444f29b',
   '4b42a1c51c8ff33279e6f577b615042981a60c0b',release179);
 fail(repo.tree(release179)==='d5a93e4949c331d9d3fcd4edddd0928e49526955','wrong #179 release tree');
 const update=checkVerifier(repo,base,expectedHead,release179,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(deflectionTrailHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===deflectionTrailHead&&source?.length===1&&source[0]===release179&&
   repo.tree(deflectionTrailHead)==='e762b196e3d76897b7513a9258a418ef600a1c51','wrong #181 ancestry or tree');
 exactChanges(repo.changes(release179,deflectionTrailHead),deflectionTrailFiles);
 exactChanges(repo.changes(base,tip),deflectionTrailFiles);
 return update;
}

// #184 installs exact eligible set pull-up decision scope.
const release181='d9e1b33270da7f5e0d2504e55a0d37a1859fa052';
const setPullupHead='6be0f90ed791095f4ecf59ac232089171dc46529';
const setPullupFiles={
 'src/core/ai.js':{before:'0927a26afff649058b8aa7a986789c50f2ee38a7',after:'577074d116e00ba04f33f35747d96e2b06fdef7c'}
};
function checkSetPullup(repo,base,expectedHead,tip='HEAD'){
 const installed=checkDeflectionTrail(repo,'0088b39ad2004d6f4c42d71715a9607ac7138f03',
   'd800e4f6810e609713a99abb0a1d4f5cd0323cbc',release181);
 fail(repo.tree(release181)==='f0feef8cd788011270e9b3bc90486c878be7f558','wrong #181 release tree');
 const update=checkVerifier(repo,base,expectedHead,release181,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(setPullupHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===setPullupHead&&source?.length===1&&source[0]===release181&&
   repo.tree(setPullupHead)==='b743299b0a215cf353cf6afb93731df3f8160c44','wrong #183 ancestry or tree');
 exactChanges(repo.changes(release181,setPullupHead),setPullupFiles);
 exactChanges(repo.changes(base,tip),setPullupFiles);
 return update;
}

// #186 installs exact eligible player-driven arcade attack scope.
const release183='d7630030f78018e1656611ced8314babdae180f4';
const arcadeAttackHead='e21add87d72b75c5e81930f3b0e23b98b52f78b4';
const arcadeAttackFiles={
 'src/core/ai.js':{before:'577074d116e00ba04f33f35747d96e2b06fdef7c',after:'92895098472fb0b4c51a9c86b5185f9baa19c148'},
 'src/core/simulation.js':{before:'bd3c4820759852de9362c63ddeb6701a4b9e49f0',after:'fbcc42d7320fd5502b6adcd6bc1b9c3b0803d597'},
 'src/main.js':{before:'3dfedcc6235cf46d0e35f8624084450699445a8b',after:'65b33f10c4779abe4231045dfc5f500362cd5c6e'},
 'src/style.css':{before:'8e49eb8ac795d041e74a896ddebf017a63b8f967',after:'20cf7d52860b31996f31f09292ada5b5baaa1817'}
};
function checkArcadeAttack(repo,base,expectedHead,tip='HEAD'){
 const installed=checkSetPullup(repo,'a0fe62aba8c36f2213ac2eb030db19a2ab33acf7',
   '7967718849b142eafd8d5f1162957fe49d38d067',release183);
 fail(repo.tree(release183)==='fe8353d26dfc264ac0bd8fcb8086ef8ce14d2dcf','wrong #183 release tree');
 const update=checkVerifier(repo,base,expectedHead,release183,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(arcadeAttackHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===arcadeAttackHead&&source?.length===1&&source[0]===release183&&
   repo.tree(arcadeAttackHead)==='da7399f1cfad4add6eb261788094f026a8afce35','wrong #185 ancestry or tree');
 exactChanges(repo.changes(release183,arcadeAttackHead),arcadeAttackFiles);
 exactChanges(repo.changes(base,tip),arcadeAttackFiles);
 return update;
}

// #188 installs exact eligible second-read offense scope.
const release185='7e7f662ed84cd93035d60c0999e237ff22861835';
const secondReadHead='4b01b17224a5a1c20ecfcd324642ee221d220cc0';
const secondReadFiles={
 'src/core/ai.js':{before:'92895098472fb0b4c51a9c86b5185f9baa19c148',after:'626bd591bd3e8e1be2173ec660381fe831b53dc4'},
 'src/core/simulation.js':{before:'fbcc42d7320fd5502b6adcd6bc1b9c3b0803d597',after:'72e00d0a91a70c7a15f65efeac63412a146128d3'},
 'src/main.js':{before:'65b33f10c4779abe4231045dfc5f500362cd5c6e',after:'2c8091b2b248230f1e257d90beb7df853771ddd2'},
 'src/style.css':{before:'20cf7d52860b31996f31f09292ada5b5baaa1817',after:'30327750581e4a812bad18daa7211634797b38d1'}
};
function checkSecondRead(repo,base,expectedHead,tip='HEAD'){
 const installed=checkArcadeAttack(repo,'81b1045f11c7ffc37060dfe04ca5228df4d5438f',
   '7aaa2e371501e641daf0888f2a6745fc041eafc6',release185);
 fail(repo.tree(release185)==='25f14ac75c0714aab91739f4655bf419e287af76','wrong #185 release tree');
 const update=checkVerifier(repo,base,expectedHead,release185,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(secondReadHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===secondReadHead&&source?.length===1&&source[0]===release185&&repo.tree(secondReadHead)==='7e5d41d0454ed68457da43dfc9562e517af1f879','wrong #187 ancestry or tree');
 exactChanges(repo.changes(release185,secondReadHead),secondReadFiles);
 exactChanges(repo.changes(base,tip),secondReadFiles);
 return update;
}

// #190 installs exact eligible real side-defense scope.
const release187='50a7bfbc0e50d0e1dd2dfad92fd099b84e1a5e49';
const sideDefenseHead='5b521da2ad62024f82f693370665ddfb20d6d65e';
const sideDefenseFiles={
 'src/core/simulation.js':{before:'72e00d0a91a70c7a15f65efeac63412a146128d3',after:'0036bad2624493f96e46f3ad8f53b9b7fbcc227c'},
 'src/main.js':{before:'2c8091b2b248230f1e257d90beb7df853771ddd2',after:'602472305971a9d384e626b4c324fde60a964dee'}
};
function checkSideDefense(repo,base,expectedHead,tip='HEAD'){
 const installed=checkSecondRead(repo,'d537e888ebcba816c4753f2c1771ac1f75f3efd5',
   '231d1200b89941c5fde22ee8c6f4ddeb6a11bd9d',release187);
 fail(repo.tree(release187)==='fb100b29356bc0cfdc58379cc8ded202bb5ee25f','wrong #187 release tree');
 const update=checkVerifier(repo,base,expectedHead,release187,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(sideDefenseHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===sideDefenseHead&&source?.length===1&&source[0]===release187&&repo.tree(sideDefenseHead)==='8939215e62b60d3e883ae780bafbca8d4a05e655','wrong #189 ancestry or tree');
 exactChanges(repo.changes(release187,sideDefenseHead),sideDefenseFiles);
 exactChanges(repo.changes(base,tip),sideDefenseFiles);
 return update;
}

// #192 installs exact eligible manual slide-steal rip scope.
const release189='ab3dd2360efbf06cd95ce5649ca63ad53c65f9b0';
const slideRipHead='0a26895e67ef546cb3f41c144dc821877e52f804';
const slideRipFiles={
 'src/core/simulation.js':{before:'0036bad2624493f96e46f3ad8f53b9b7fbcc227c',after:'1cd02ed0a3cf6425e4c840562f6ca0b2f7604a60'},
 'src/main.js':{before:'602472305971a9d384e626b4c324fde60a964dee',after:'12b9dbd18246586eff6883a30d09d29d323a10c8'}
};
function checkSlideRip(repo,base,expectedHead,tip='HEAD'){
 const installed=checkSideDefense(repo,'7c0c81fa30495b1d4d589277cb1617b2c462e73c',
   '08962ac235000e838e68e1aefe112bd9003c7e30',release189);
 fail(repo.tree(release189)==='088a3b82b2b8b68b0f2d5c39053ffb61201a112e','wrong #189 release tree');
 const update=checkVerifier(repo,base,expectedHead,release189,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(slideRipHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===slideRipHead&&source?.length===1&&source[0]===release189&&repo.tree(slideRipHead)==='a628bd00ed4d398876d0b786eeee3624d8f11e77','wrong #191 ancestry or tree');
 exactChanges(repo.changes(release189,slideRipHead),slideRipFiles);
 exactChanges(repo.changes(base,tip),slideRipFiles);
 return update;
}

// #194 installs exact eligible counter-protection and contested loose-ball scope.
const release191='7cc605e34aa13c6131a6f52e2862dff537294682';
const ballProtectionHead='81cd5547801f4d3fc5a63d03f6001bedc565467b';
const ballProtectionFiles={
 'src/core/ai.js':{before:'626bd591bd3e8e1be2173ec660381fe831b53dc4',after:'47b739c9ded0727226c381b1662479f7c3c0933d'},
 'src/core/simulation.js':{before:'1cd02ed0a3cf6425e4c840562f6ca0b2f7604a60',after:'7ae7be96e9da81352e398723f7c2f9071a0a574d'},
 'src/main.js':{before:'12b9dbd18246586eff6883a30d09d29d323a10c8',after:'aa92441227842d80bd1d4386a852e435d6b6fda9'}
};
function checkBallProtection(repo,base,expectedHead,tip='HEAD'){
 const installed=checkSlideRip(repo,'fbc9682bf9224e0d532cebdf6a621f5b4973e99a',
   '44c024cd61a9796b62c32c84793daad21a96077a',release191);
 fail(repo.tree(release191)==='efd58e66d9e56e520ea3e905cf593bef5444fd60','wrong #191 release tree');
 const update=checkVerifier(repo,base,expectedHead,release191,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(ballProtectionHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===ballProtectionHead&&source?.length===1&&source[0]===release191&&repo.tree(ballProtectionHead)==='ef5754bab7cf7821fd46498a4e26c46932ff10d9','wrong #193 ancestry or tree');
 exactChanges(repo.changes(release191,ballProtectionHead),ballProtectionFiles);
 exactChanges(repo.changes(base,tip),ballProtectionFiles);
 return update;
}

// #196 installs exact eligible transition and protection-cost scope.
const release193='67ccd76fc8e0951cafc004f9cb8dd2223fa52a69';
const fastBreakHead='0d3bcd83e7dc0ce9f0ec5ce0e2f43404fc80c7af';
const fastBreakFiles={
 'src/core/ai.js':{before:'47b739c9ded0727226c381b1662479f7c3c0933d',after:'77d28cf680212a657731a644ef3d59b27310e829'},
 'src/core/simulation.js':{before:'7ae7be96e9da81352e398723f7c2f9071a0a574d',after:'9759ded3ffa47203cbd0dba661c9510856210132'},
 'src/main.js':{before:'aa92441227842d80bd1d4386a852e435d6b6fda9',after:'f14b2ff4110e83060b566c1eead374efc80473ae'}
};
function checkFastBreak(repo,base,expectedHead,tip='HEAD'){
 const installed=checkBallProtection(repo,'e2687647c3c4e7e86963315afe2eb2855cbd376f',
   '51f4dba8e95a7ce443959abfac0a9b45f1d2eefe',release193);
 fail(repo.tree(release193)==='bed96fcf60c5686342c2e7ae34e3a0fa7b11fa0d','wrong #193 release tree');
 const update=checkVerifier(repo,base,expectedHead,release193,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(fastBreakHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===fastBreakHead&&source?.length===1&&source[0]===release193&&repo.tree(fastBreakHead)==='303156663c0a386a3ef5b6d1112f7dd88ee5a757','wrong #195 ancestry or tree');
 exactChanges(repo.changes(release193,fastBreakHead),fastBreakFiles);
 exactChanges(repo.changes(base,tip),fastBreakFiles);
 return update;
}

// #198 installs exact eligible transition and protection-cost scope.
const release195='4795db761638e818bde07bcc41cdb44321fa4b7f';
const rimRecoveryHead='f7d67baaf4f609e48ab29d79542ce80ab4d29cc0';
const rimRecoveryFiles={
 'src/core/ai.js':{before:'77d28cf680212a657731a644ef3d59b27310e829',after:'003933088f5e7f87c6732ec1a19095a60d7e7344'},
 'src/core/simulation.js':{before:'9759ded3ffa47203cbd0dba661c9510856210132',after:'59114508c87a252e98e8fe1d110d0f1b091de04c'},
 'src/main.js':{before:'f14b2ff4110e83060b566c1eead374efc80473ae',after:'6119633be0c948c4ae35fc100166ff495db2a999'}
};
function checkRimRecovery(repo,base,expectedHead,tip='HEAD'){
 const installed=checkFastBreak(repo,'fdd0a3aef7a34d06e08847dc868aa2dffed3dc83',
   'c487a061020a460fd1ddaaac78be646e3e64c893',release195);
 fail(repo.tree(release195)==='f98ebbd94407de78256b8b70fc5ed9d1efe04c74','wrong #195 release tree');
 const update=checkVerifier(repo,base,expectedHead,release195,installed);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(rimRecoveryHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===rimRecoveryHead&&source?.length===1&&source[0]===release195&&repo.tree(rimRecoveryHead)==='05a9788f7ed271d0f805b35ed4f7012449bc22d0','wrong #197 ancestry or tree');
 exactChanges(repo.changes(release195,rimRecoveryHead),rimRecoveryFiles);
 exactChanges(repo.changes(base,tip),rimRecoveryFiles);
 return update;
}

// #200 installs exact eligible transition and protection-cost scope.
const release197='73ee75bd2a8ab442a4c8e2dbd03fc732ba452e90';
const signatureIdentityHead='7445ccff9800ab7865b77cb6fbd0fe65161f6b92';
const signatureIdentityFiles={
 'src/core/animation.js':{before:'c8960deae168be703a421a8cac40d9e6efb2c6d3',after:'0f10aa1bd96c77445210aa454d948f807d35e12f'},
 'src/content/teams.js':{before:'f113043ac852e25f454e1c7acdfa8a9ceee7365e',after:'0fb31e6dddd849be514589e787287eb96c5c9318'},
 'src/core/ai.js':{before:'003933088f5e7f87c6732ec1a19095a60d7e7344',after:'37e4a5038294d6c20eae3662da8c005e035fd632'},
 'src/core/simulation.js':{before:'59114508c87a252e98e8fe1d110d0f1b091de04c',after:'adb77785cbc352ae5fe1fb7252911e016889a316'},
 'src/main.js':{before:'6119633be0c948c4ae35fc100166ff495db2a999',after:'ef6f09704c51ea3cd9ebdb6b778c4e42071deb89'}
};
// #201 corrects the trusted gate's explicit index entry list to reconstruct
// all five already-reviewed game blobs; it does not change game eligibility.
const installed200='a2364bdee1b6cc34af6cc3b378adf2f074734766';
const reviewed200='95a4fd3ce4f8e18f9f463968977e76056fdcc960';
function checkSignatureIdentity(repo,base,expectedHead,tip='HEAD'){
 const installed=checkRimRecovery(repo,'9f7f0db4d272f3082c69ad19050fd200d2a4e8f2',
   '706365ee0911ae25e5d8571f9d27e67ce20550fa',release197);
 fail(repo.tree(release197)==='651754a9cfe257f5ad93bec4e71ec99caaa7aacf','wrong #197 release tree');
 const prior=checkVerifier(repo,installed200,reviewed200,release197,installed);
 fail(repo.tree(installed200)==='0a31a850dab11becf14c479b4871069469c73178','wrong #200 installed tree');
 if(base==='HEAD'&&repo.parents('HEAD')?.[0]===release197){
   checkVerifier(repo,'HEAD',expectedHead,release197,installed);return;
 }
 const update=checkVerifier(repo,base,expectedHead,installed200,prior);
 if(base==='HEAD')return;
 const merge=repo.parents(tip),source=repo.parents(signatureIdentityHead);
 fail(merge?.length===2&&merge[0]===base&&merge[1]===signatureIdentityHead&&source?.length===1&&source[0]===release197&&repo.tree(signatureIdentityHead)==='1b7d70e2a9702b0f6e26813e1954ecf380080593','wrong #199 ancestry or tree');
 exactChanges(repo.changes(release197,signatureIdentityHead),signatureIdentityFiles);
 exactChanges(repo.changes(base,tip),signatureIdentityFiles);
 return update;
}

export function assertPullRequestEvolutionScope(base,head,number,repo=repository){
  fail(sha(base)&&sha(head),'missing trusted PR identity');
  checkOrigin(repo);
  if(base===installed200){
    fail(String(number)==='201','only signature-identity verifier correction PR #201 is eligible');
    checkSignatureIdentity(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:true,rimRecovery:true,signatureIdentity:false};
  }
  if(base===release197){
    fail(String(number)==='200','only signature-identity scope PR #200 is eligible');
    checkSignatureIdentity(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:true,rimRecovery:true,signatureIdentity:false};
  }
  if(head===signatureIdentityHead){
    fail(String(number)==='199','only signature-identity PR #199 is eligible');
    checkSignatureIdentity(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:true,rimRecovery:true,signatureIdentity:true};
  }
  if(base===release195){
    fail(String(number)==='198','only rim-recovery scope PR #198 is eligible');
    checkRimRecovery(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:true,rimRecovery:false};
  }
  if(head===rimRecoveryHead){
    fail(String(number)==='197','only rim-recovery PR #197 is eligible');
    checkRimRecovery(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:true,rimRecovery:true};
  }
  if(base===release193){
    fail(String(number)==='196','only fast-break scope PR #196 is eligible');
    checkFastBreak(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:false};
  }
  if(head===fastBreakHead){
    fail(String(number)==='195','only fast-break PR #195 is eligible');
    checkFastBreak(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true,fastBreak:true};
  }
  if(base===release191){
    fail(String(number)==='194','only ball-protection scope PR #194 is eligible');
    checkBallProtection(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:false};
  }
  if(head===ballProtectionHead){
    fail(String(number)==='193','only ball-protection PR #193 is eligible');
    checkBallProtection(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true,ballProtection:true};
  }
  if(base===release189){
    fail(String(number)==='192','only slide-rip scope PR #192 is eligible');
    checkSlideRip(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:false};
  }
  if(head===slideRipHead){
    fail(String(number)==='191','only slide-rip PR #191 is eligible');
    checkSlideRip(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true,slideRip:true};
  }
  if(base===release187){
    fail(String(number)==='190','only side-defense scope PR #190 is eligible');
    checkSideDefense(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:false};
  }
  if(head===sideDefenseHead){
    fail(String(number)==='189','only side-defense PR #189 is eligible');
    checkSideDefense(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true,sideDefense:true};
  }
  if(base===release185){
    fail(String(number)==='188','only second-read policy PR #188 is eligible');
    checkSecondRead(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:false};
  }
  if(head===secondReadHead){
    fail(String(number)==='187','only second-read PR #187 is eligible');
    checkSecondRead(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true,secondRead:true};
  }
  if(base===release183){
    fail(String(number)==='186','only arcade-attack policy PR #186 is eligible');
    checkArcadeAttack(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:false};
  }
  if(head===arcadeAttackHead){
    fail(String(number)==='185','only arcade-attack PR #185 is eligible');
    checkArcadeAttack(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true,arcadeAttack:true};
  }
  if(base===release181){
    fail(String(number)==='184','only set-pullup policy PR #184 is eligible');
    checkSetPullup(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:false};
  }
  if(head===setPullupHead){
    fail(String(number)==='183','only set-pullup PR #183 is eligible');
    checkSetPullup(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true,setPullup:true};
  }
  if(base===release179){
    fail(String(number)==='182','only deflection-trail policy PR #182 is eligible');
    checkDeflectionTrail(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:false};
  }
  if(head===deflectionTrailHead){
    fail(String(number)==='181','only deflection-trail PR #181 is eligible');
    checkDeflectionTrail(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true,deflectionTrail:true};
  }
  if(base===release177){
    fail(String(number)==='180','only carrier-turn policy PR #180 is eligible');
    checkCarrierTurn(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:false};
  }
  if(head===carrierTurnHead){
    fail(String(number)==='179','only carrier-turn PR #179 is eligible');
    checkCarrierTurn(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true,carrierTurn:true};
  }
  if(base===release175){
    fail(String(number)==='178','only rim-closeout policy PR #178 is eligible');
    checkRimCloseout(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:false};
  }
  if(head===rimCloseoutHead){
    fail(String(number)==='177','only rim-closeout PR #177 is eligible');
    checkRimCloseout(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true,rimCloseout:true};
  }
  if(base===release173){
    fail(String(number)==='176','only defensive-switches policy PR #176 is eligible');
    checkDefensiveSwitches(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:false};
  }
  if(head===defensiveSwitchesHead){
    fail(String(number)==='175','only defensive-switches PR #175 is eligible');
    checkDefensiveSwitches(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true,defensiveSwitches:true};
  }
  if(base===release171){
    fail(String(number)==='174','only jumper-gather-brake policy PR #174 is eligible');
    checkJumperGatherBrake(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:false};
  }
  if(head===jumperGatherBrakeHead){
    fail(String(number)==='173','only jumper-gather-brake PR #173 is eligible');
    checkJumperGatherBrake(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true,jumperGatherBrake:true};
  }
  if(base===release169){
    fail(String(number)==='172','only pressure-outlet-pass policy PR #172 is eligible');
    checkPressureOutletPass(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:false};
  }
  if(head===pressureOutletPassHead){
    fail(String(number)==='171','only pressure-outlet-pass PR #171 is eligible');
    checkPressureOutletPass(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true,pressureOutletPass:true};
  }
  if(base===release167){
    fail(String(number)==='170','only clutch-contested-gather policy PR #170 is eligible');
    checkClutchContestedGather(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:false};
  }
  if(head===clutchContestedGatherHead){
    fail(String(number)==='169','only clutch-contested-gather PR #169 is eligible');
    checkClutchContestedGather(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true,clutchContestedGather:true};
  }
  if(base===release165){
    fail(String(number)==='168','only clutch-score-selection policy PR #168 is eligible');
    checkClutchScoreSelection(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:false};
  }
  if(head===clutchScoreSelectionHead){
    fail(String(number)==='167','only clutch-score-selection PR #167 is eligible');
    checkClutchScoreSelection(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true,clutchScoreSelection:true};
  }
  if(base===release163){
    fail(String(number)==='166','only deep-shot-frame policy PR #166 is eligible');
    checkDeepShotFrame(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:false};
  }
  if(head===deepShotFrameHead){
    fail(String(number)==='165','only deep-shot-frame PR #165 is eligible');
    checkDeepShotFrame(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true,deepShotFrame:true};
  }
  if(base===release161){
    fail(String(number)==='164','only late-possession-shot policy PR #164 is eligible');
    checkLatePossessionShot(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:false};
  }
  if(head===latePossessionShotHead){
    fail(String(number)==='163','only late-possession-shot PR #163 is eligible');
    checkLatePossessionShot(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true,latePossessionShot:true};
  }
  if(base===release159){
    fail(String(number)==='162','only pass-clock policy PR #162 is eligible');
    checkPassClock(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:false};
  }
  if(head===passClockHead){
    fail(String(number)==='161','only pass-clock PR #161 is eligible');
    checkPassClock(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true,passClock:true};
  }
  if(base===release157){
    fail(String(number)==='160','only deadline-audio policy PR #160 is eligible');
    checkDeadlineAudio(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:false};
  }
  if(head===deadlineAudioHead){
    fail(String(number)==='159','only deadline-audio PR #159 is eligible');
    checkDeadlineAudio(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true,deadlineAudio:true};
  }
  if(base===release155){
    fail(String(number)==='158','only decimal-clock policy PR #158 is eligible');
    checkDecimalClock(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:false};
  }
  if(head===decimalClockHead){
    fail(String(number)==='157','only decimal-clock PR #157 is eligible');
    checkDecimalClock(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true,decimalClock:true};
  }
  if(base===release153){
    fail(String(number)==='156','only clutch-cpu policy PR #156 is eligible');
    checkClutchCpu(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:false};
  }
  if(head===clutchCpuHead){
    fail(String(number)==='155','only clutch-cpu PR #155 is eligible');
    checkClutchCpu(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true,clutchCpu:true};
  }
  if(base===release151){
    fail(String(number)==='154','only shot-window-audio policy PR #154 is eligible');
    checkShotWindowAudio(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:false};
  }
  if(head===shotWindowAudioHead){
    fail(String(number)==='153','only shot-window-audio PR #153 is eligible');
    checkShotWindowAudio(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true,shotWindowAudio:true};
  }
  if(base===release149){
    fail(String(number)==='152','only airborne-loose-floor policy PR #152 is eligible');
    checkAirborneLooseFloor(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:false};
  }
  if(head===airborneLooseFloorHead){
    fail(String(number)==='151','only airborne-loose-floor PR #151 is eligible');
    checkAirborneLooseFloor(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true,airborneLooseFloor:true};
  }
  if(base===release147){
    fail(String(number)==='150','only possession-regain policy PR #150 is eligible');
    checkPossessionRegain(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:false};
  }
  if(head===possessionRegainHead){
    fail(String(number)==='149','only possession-regain PR #149 is eligible');
    checkPossessionRegain(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true,possessionRegain:true};
  }
  if(base===release145){
    fail(String(number)==='148','only offscreen-teammate policy PR #148 is eligible');
    checkOffscreenTeammate(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:false};
  }
  if(head===offscreenTeammateHead){
    fail(String(number)==='147','only offscreen-teammate PR #147 is eligible');
    checkOffscreenTeammate(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true,offscreenTeammate:true};
  }
  if(base===release143){
    fail(String(number)==='146','only teammate-spacing policy PR #146 is eligible');
    checkTeammateSpacing(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:false};
  }
  if(head===teammateSpacingHead){
    fail(String(number)==='145','only teammate-spacing PR #145 is eligible');
    checkTeammateSpacing(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true,teammateSpacing:true};
  }
  if(base===release141){
    fail(String(number)==='144','only shot-timing policy PR #144 is eligible');
    checkShotTiming(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:false};
  }
  if(head===shotTimingHead){
    fail(String(number)==='143','only shot-timing PR #143 is eligible');
    checkShotTiming(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true,shotTiming:true};
  }
  if(base===release139){
    fail(String(number)==='142','only series-championship policy PR #142 is eligible');
    checkChampionship(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:false};
  }
  if(head===championshipHead){
    fail(String(number)==='141','only series-championship PR #141 is eligible');
    checkChampionship(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true,championship:true};
  }
  if(base===release137){
    fail(String(number)==='140','only loose-contrast policy PR #140 is eligible');
    checkLooseContrast(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:false};
  }
  if(head===looseContrastHead){
    fail(String(number)==='139','only loose-contrast PR #139 is eligible');
    checkLooseContrast(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true,looseContrast:true};
  }
  if(base===release135){
    fail(String(number)==='138','only runback-series policy PR #138 is eligible');
    checkSeries(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:false};
  }
  if(head===seriesHead){
    fail(String(number)==='137','only runback-series PR #137 is eligible');
    checkSeries(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true,series:true};
  }
  if(base===release133){
    fail(String(number)==='136','only contact-identity policy PR #136 is eligible');
    checkContactIdentity(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:false};
  }
  if(head===contactIdentityHead){
    fail(String(number)==='135','only contact-identity PR #135 is eligible');
    checkContactIdentity(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true,contactIdentity:true};
  }
  if(base===release131){
    fail(String(number)==='134','only contact-visual policy PR #134 is eligible');
    checkContactVisual(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:false};
  }
  if(head===contactVisualHead){
    fail(String(number)==='133','only contact-visual PR #133 is eligible');
    checkContactVisual(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true,contactVisual:true};
  }
  if(base===release128){
    fail(String(number)==='132','only runback policy PR #132 is eligible');
    checkRunback(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:false};
  }
  if(head===runbackHead){
    fail(String(number)==='131','only runback PR #131 is eligible');
    checkRunback(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true,runback:true};
  }
  if(base===installed129){
    fail(String(number)==='130','only corrective landscape verifier PR #130 is eligible');
    checkLandscapeCorrected(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:false};
  }
  if(base===release126){
    fail(String(number)==='129','only landscape-touch policy PR #129 is eligible');
    checkLandscape(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:false};
  }
  if(head===landscapeHead){
    fail(String(number)==='128','only landscape-touch PR #128 is eligible');
    checkLandscapeCorrected(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true,landscape:true};
  }
  if(base===release124){
    fail(String(number)==='127','only contact-audio policy PR #127 is eligible');
    checkContactAudio(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:false};
  }
  if(head===contactAudioHead){
    fail(String(number)==='126','only contact-audio PR #126 is eligible');
    checkContactAudio(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true,contactAudio:true};
  }
  if(base===release122){
    fail(String(number)==='125','only final-screen policy PR #125 is eligible');
    checkFinal(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:false};
  }
  if(head===finalHead){
    fail(String(number)==='124','only final-screen PR #124 is eligible');
    checkFinal(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true,final:true};
  }
  if(base===release120){
    fail(String(number)==='123','only contest framing policy PR #123 is eligible');
    checkContest(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:false};
  }
  if(head===contestHead){
    fail(String(number)==='122','only contest framing PR #122 is eligible');
    checkContest(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true,contest:true};
  }
  if(base===release118){
    fail(String(number)==='121','only touch steering policy PR #121 is eligible');
    checkTouch(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:false};
  }
  if(head===touchHead){
    fail(String(number)==='120','only touch steering PR #120 is eligible');
    checkTouch(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true,touch:true};
  }
  if(base===release116){
    fail(String(number)==='119','only finish audio policy PR #119 is eligible');
    checkAudio(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:false};
  }
  if(head===audioHead){
    fail(String(number)==='118','only finish audio PR #118 is eligible');
    checkAudio(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true,audio:true};
  }
  if(base===release114){
    fail(String(number)==='117','only marker policy PR #117 is eligible');
    checkMarkers(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:false};
  }
  if(head===markerHead){
    fail(String(number)==='116','only marker PR #116 is eligible');
    checkMarkers(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true,markers:true};
  }
  if(base===release112){
    fail(String(number)==='115','only net policy PR #115 is eligible');
    checkNet(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:false};
  }
  if(head===netHead){
    fail(String(number)==='114','only net PR #114 is eligible');
    checkNet(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true,net:true};
  }
  if(base===release110){
    fail(String(number)==='113','only Nox policy PR #113 is eligible');
    checkNox(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:false};
  }
  if(head===noxHead){
    fail(String(number)==='112','only Nox PR #112 is eligible');
    checkNox(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true,nox:true};
  }
  if(base===release108){
    fail(String(number)==='111','only windmill policy PR #111 is eligible');
    checkWindmill(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:false};
  }
  if(head===windmillHead){
    fail(String(number)==='110','only windmill PR #110 is eligible');
    checkWindmill(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true,windmill:true};
  }
  if(base===release106){
    fail(String(number)==='109','only ball outline policy PR #109 is eligible');
    checkEdge(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:false};
  }
  if(head===edgeHead){
    fail(String(number)==='108','only ball outline PR #108 is eligible');
    checkEdge(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true,edge:true};
  }
  if(base===release104){
    fail(String(number)==='107','only chase policy PR #107 is eligible');
    checkChase(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:true,chase:false};
  }
  if(head===chaseHead){
    fail(String(number)==='106','only chase PR #106 is eligible');
    checkChase(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true,chase:true};
  }
  if(base===release102){
    fail(String(number)==='105','only contact policy PR #105 is eligible');
    checkContact(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:true,contact:false};
  }
  if(head===contactHead){
    fail(String(number)==='104','only contact PR #104 is eligible');
    checkContact(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true,contact:true};
  }
  if(base===release100){
    fail(String(number)==='103','only inbound policy PR #103 is eligible');
    checkInbound(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:true,inbound:false};
  }
  if(head===inboundHead){
    fail(String(number)==='102','only inbound PR #102 is eligible');
    checkInbound(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true,inbound:true};
  }
  if(base===release97){
    fail(String(number)==='101','only camera policy PR #101 is eligible');
    checkCamera(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:true,camera:false};
  }
  if(head===cameraHead){
    fail(String(number)==='100','only camera PR #100 is eligible');
    checkCamera(repo,base);
    return {policyVersion:37,verifierMigration:false,possession:true,camera:true};
  }
  if(base===installed98){
    fail(String(number)==='99','only correction PR #99 is eligible');
    checkInstallation(repo,'HEAD',head);
    return {policyVersion:37,verifierMigration:true,possession:false};
  }
  fail(String(number)===String(pins.pr)&&head===pins.head,'only the reviewed PR head is eligible');
  checkGame(repo,base);
  return {policyVersion:37,verifierMigration:false,possession:true};
}

// A manual audit requires the same normal merges as the PR check.
export function validateRelease(repo=repository){
  checkOrigin(repo);
  const [base,head]=repo.parents('HEAD');
  if(base===release197||base===installed200||head===signatureIdentityHead){
    checkSignatureIdentity(repo,base===release197||base===installed200?'HEAD':base);
    return true;
  }
  if(base===release195||head===rimRecoveryHead){
    checkRimRecovery(repo,base===release195?'HEAD':base);
    return true;
  }
  if(base===release193||head===fastBreakHead){
    checkFastBreak(repo,base===release193?'HEAD':base);
    return true;
  }
  if(base===release191||head===ballProtectionHead){
    checkBallProtection(repo,base===release191?'HEAD':base);
    return true;
  }
  if(base===release189||head===slideRipHead){
    checkSlideRip(repo,base===release189?'HEAD':base);
    return true;
  }
  if(base===release187||head===sideDefenseHead){
    checkSideDefense(repo,base===release187?'HEAD':base);
    return true;
  }
  if(base===release185||head===secondReadHead){
    checkSecondRead(repo,base===release185?'HEAD':base);
    return true;
  }
  if(base===release183||head===arcadeAttackHead){
    checkArcadeAttack(repo,base===release183?'HEAD':base);
    return true;
  }
  if(base===release181||head===setPullupHead){
    checkSetPullup(repo,base===release181?'HEAD':base);
    return true;
  }
  if(base===release179||head===deflectionTrailHead){
    checkDeflectionTrail(repo,base===release179?'HEAD':base);
    return true;
  }
  if(base===release177||head===carrierTurnHead){
    checkCarrierTurn(repo,base===release177?'HEAD':base);
    return true;
  }
  if(base===release175||head===rimCloseoutHead){
    checkRimCloseout(repo,base===release175?'HEAD':base);
    return true;
  }
  if(base===release173||head===defensiveSwitchesHead){
    checkDefensiveSwitches(repo,base===release173?'HEAD':base);
    return true;
  }
  if(base===release171||head===jumperGatherBrakeHead){
    checkJumperGatherBrake(repo,base===release171?'HEAD':base);
    return true;
  }
  if(base===release169||head===pressureOutletPassHead){
    checkPressureOutletPass(repo,base===release169?'HEAD':base);
    return true;
  }
  if(base===release167||head===clutchContestedGatherHead){
    checkClutchContestedGather(repo,base===release167?'HEAD':base);
    return true;
  }
  if(base===release165||head===clutchScoreSelectionHead){
    checkClutchScoreSelection(repo,base===release165?'HEAD':base);
    return true;
  }
  if(base===release163||head===deepShotFrameHead){
    checkDeepShotFrame(repo,base===release163?'HEAD':base);
    return true;
  }
  if(base===release161||head===latePossessionShotHead){
    checkLatePossessionShot(repo,base===release161?'HEAD':base);
    return true;
  }
  if(base===release159||head===passClockHead){
    checkPassClock(repo,base===release159?'HEAD':base);
    return true;
  }
  if(base===release157||head===deadlineAudioHead){
    checkDeadlineAudio(repo,base===release157?'HEAD':base);
    return true;
  }
  if(base===release155||head===decimalClockHead){
    checkDecimalClock(repo,base===release155?'HEAD':base);
    return true;
  }
  if(base===release153||head===clutchCpuHead){
    checkClutchCpu(repo,base===release153?'HEAD':base);
    return true;
  }
  if(base===release151||head===shotWindowAudioHead){
    checkShotWindowAudio(repo,base===release151?'HEAD':base);
    return true;
  }
  if(base===release149||head===airborneLooseFloorHead){
    checkAirborneLooseFloor(repo,base===release149?'HEAD':base);
    return true;
  }
  if(base===release147||head===possessionRegainHead){
    checkPossessionRegain(repo,base===release147?'HEAD':base);
    return true;
  }
  if(base===release145||head===offscreenTeammateHead){
    checkOffscreenTeammate(repo,base===release145?'HEAD':base);
    return true;
  }
  if(base===release143||head===teammateSpacingHead){
    checkTeammateSpacing(repo,base===release143?'HEAD':base);
    return true;
  }
  if(base===release141||head===shotTimingHead){
    checkShotTiming(repo,base===release141?'HEAD':base);
    return true;
  }
  if(base===release139||head===championshipHead){
    checkChampionship(repo,base===release139?'HEAD':base);
    return true;
  }
  if(base===release137||head===looseContrastHead){
    checkLooseContrast(repo,base===release137?'HEAD':base);
    return true;
  }
  if(base===release135||head===seriesHead){
    checkSeries(repo,base===release135?'HEAD':base);
    return true;
  }
  if(base===release133||head===contactIdentityHead){
    checkContactIdentity(repo,base===release133?'HEAD':base);
    return true;
  }
  if(base===release131||head===contactVisualHead){
    checkContactVisual(repo,base===release131?'HEAD':base);
    return true;
  }
  if(base===release128||head===runbackHead){
    checkRunback(repo,base===release128?'HEAD':base);
    return true;
  }
  if(base===installed129||head===landscapeHead){
    checkLandscapeCorrected(repo,base===installed129?'HEAD':base);
    return true;
  }
  if(base===release126){
    checkLandscape(repo,'HEAD');
    return true;
  }
  if(base===release124||head===contactAudioHead){
    checkContactAudio(repo,base===release124?'HEAD':base);
    return true;
  }
  if(base===release122||head===finalHead){
    checkFinal(repo,base===release122?'HEAD':base);
    return true;
  }
  if(base===release120||head===contestHead){
    checkContest(repo,base===release120?'HEAD':base);
    return true;
  }
  if(base===release118||head===touchHead){
    checkTouch(repo,base===release118?'HEAD':base);
    return true;
  }
  if(base===release116||head===audioHead){
    checkAudio(repo,base===release116?'HEAD':base);
    return true;
  }
  if(base===release114||head===markerHead){
    checkMarkers(repo,base===release114?'HEAD':base);
    return true;
  }
  if(base===release112||head===netHead){
    checkNet(repo,base===release112?'HEAD':base);
    return true;
  }
  if(base===release110||head===noxHead){
    checkNox(repo,base===release110?'HEAD':base);
    return true;
  }
  if(base===release108||head===windmillHead){
    checkWindmill(repo,base===release108?'HEAD':base);
    return true;
  }
  if(base===release106||head===edgeHead){
    checkEdge(repo,base===release106?'HEAD':base);
    return true;
  }
  if(base===release104||head===chaseHead){
    checkChase(repo,base===release104?'HEAD':base);
    return true;
  }
  if(base===release102||head===contactHead){
    checkContact(repo,base===release102?'HEAD':base);
    return true;
  }
  if(base===release100||head===inboundHead){
    checkInbound(repo,base===release100?'HEAD':base);
    return true;
  }
  if(base===release97||head===cameraHead){
    checkCamera(repo,base===release97?'HEAD':base);
    return true;
  }
  if(base===installed98){
    checkInstallation(repo,'HEAD');
    return false;
  }
  const installed=checkGame(repo,base);
  exactChanges(repo.changes(pins.base,'HEAD'),{...installed,...game});
  return true;
}

export function assertVersionedSourceEvolution(snapshot,repo=repository){
  const possession=validateRelease(repo);
  const history=repo.changes(snapshot,pins.base);
  const paths=history.map(row=>row.path);
  const objects=Object.fromEntries(history.map(row=>[row.path,row.after]));
  const era=previousEvolution(paths,objects);
  fail(era.policyVersion===36&&era.lulaFull&&era.visualQa&&era.kriosVisualQa,'incomplete historical artwork review');
  const [base,head]=repo.parents('HEAD');
  const signatureIdentity=head===signatureIdentityHead,rimRecovery=head===rimRecoveryHead||base===release197||signatureIdentity;
  const fastBreak=head===fastBreakHead||base===release195||rimRecovery;
  const ballProtection=head===ballProtectionHead||base===release193||fastBreak;
  const slideRip=head===slideRipHead||base===release191||ballProtection;
  const sideDefense=head===sideDefenseHead||base===release189||slideRip;
  const secondRead=head===secondReadHead||base===release187||sideDefense;
  const arcadeAttack=head===arcadeAttackHead||base===release185||secondRead;
  const setPullup=head===setPullupHead||base===release183||arcadeAttack;
  const deflectionTrail=head===deflectionTrailHead||base===release181||setPullup;
  const carrierTurn=head===carrierTurnHead||base===release179||deflectionTrail;
  const rimCloseout=head===rimCloseoutHead||base===release177||carrierTurn;
  const defensiveSwitches=head===defensiveSwitchesHead||base===release175||rimCloseout;
  const jumperGatherBrake=head===jumperGatherBrakeHead||base===release173||defensiveSwitches;
  const pressureOutletPass=head===pressureOutletPassHead||base===release171||jumperGatherBrake;
  const clutchContestedGather=head===clutchContestedGatherHead||base===release169||pressureOutletPass;
  const clutchScoreSelection=head===clutchScoreSelectionHead||base===release167||clutchContestedGather;
  const deepShotFrame=head===deepShotFrameHead||base===release165||clutchScoreSelection;
  const latePossessionShot=head===latePossessionShotHead||base===release163||deepShotFrame;
  const passClock=head===passClockHead||base===release161||latePossessionShot;
  const deadlineAudio=head===deadlineAudioHead||base===release159||passClock;
  const decimalClock=head===decimalClockHead||base===release157||deadlineAudio;
  const clutchCpu=head===clutchCpuHead||base===release155||decimalClock;
  const shotWindowAudio=head===shotWindowAudioHead||base===release153||clutchCpu;
  const airborneLooseFloor=head===airborneLooseFloorHead||base===release151||shotWindowAudio;
  const possessionRegain=head===possessionRegainHead||base===release149||airborneLooseFloor;
  const offscreenTeammate=head===offscreenTeammateHead||base===release147||possessionRegain;
  const teammateSpacing=head===teammateSpacingHead||base===release145||offscreenTeammate;
  const shotTiming=head===shotTimingHead||base===release143||teammateSpacing;
  const championship=head===championshipHead||base===release141||shotTiming;
  const looseContrast=head===looseContrastHead||base===release139||championship;
  const series=head===seriesHead||base===release137||looseContrast;
  const contactIdentity=head===contactIdentityHead||base===release135||series;
  const contactVisual=head===contactVisualHead||base===release133||contactIdentity;
  const runback=head===runbackHead||base===release131||contactVisual;
  const landscape=head===landscapeHead||base===release128||runback;
  const contactAudio=head===contactAudioHead||base===release126||base===installed129||landscape;
  const final=head===finalHead||base===release124||contactAudio;
  const contest=head===contestHead||base===release122||final;
  const touch=head===touchHead||base===release120||contest;
  const audio=head===audioHead||base===release118||touch;
  const markers=head===markerHead||base===release116||audio;
  const net=head===netHead||base===release114||markers;
  const nox=head===noxHead||base===release112||net;
  const windmill=head===windmillHead||base===release110||nox;
  const edge=head===edgeHead||base===release108||windmill;
  const chase=head===chaseHead||base===release106||edge;
  const contact=head===contactHead||base===release104||chase;
  const inbound=head===inboundHead||base===release102||contact;
  return {...era,policyVersion:37,possession,camera:head===cameraHead||base===release100||inbound,
    inbound,contact,chase,edge,windmill,nox,net,markers,audio,touch,contest,final,contactAudio,landscape,runback,contactVisual,contactIdentity,series,looseContrast,championship,shotTiming,teammateSpacing,offscreenTeammate,possessionRegain,airborneLooseFloor,shotWindowAudio,clutchCpu,decimalClock,deadlineAudio,passClock,latePossessionShot,deepShotFrame,clutchScoreSelection,clutchContestedGather,pressureOutletPass,jumperGatherBrake,defensiveSwitches,rimCloseout,carrierTurn,deflectionTrail,setPullup,arcadeAttack,secondRead,sideDefense,slideRip,ballProtection,fastBreak,rimRecovery,signatureIdentity};
}

export function assertCurrentPinnedSource(path,original,head,era){
  if(era.signatureIdentity&&Object.hasOwn(signatureIdentityFiles,path)){
    fail(head===signatureIdentityFiles[path].after,'unreviewed signature-identity object '+path);
    head=signatureIdentityFiles[path].before;
  }
  if(era.rimRecovery&&Object.hasOwn(rimRecoveryFiles,path)){
    fail(head===rimRecoveryFiles[path].after,'unreviewed rim-recovery object '+path);
    head=rimRecoveryFiles[path].before;
  }
  if(era.fastBreak&&Object.hasOwn(fastBreakFiles,path)){
    fail(head===fastBreakFiles[path].after,'unreviewed fast-break object '+path);
    head=fastBreakFiles[path].before;
  }
  if(era.ballProtection&&Object.hasOwn(ballProtectionFiles,path)){
    fail(head===ballProtectionFiles[path].after,'unreviewed ball-protection object '+path);
    head=ballProtectionFiles[path].before;
  }
  if(era.slideRip&&Object.hasOwn(slideRipFiles,path)){
    fail(head===slideRipFiles[path].after,'unreviewed slide-rip object '+path);
    head=slideRipFiles[path].before;
  }
  if(era.sideDefense&&Object.hasOwn(sideDefenseFiles,path)){
    fail(head===sideDefenseFiles[path].after,'unreviewed side-defense object '+path);
    head=sideDefenseFiles[path].before;
  }
  if(era.secondRead&&Object.hasOwn(secondReadFiles,path)){
    fail(head===secondReadFiles[path].after,'unreviewed second read object '+path);
    head=secondReadFiles[path].before;
  }
  if(era.arcadeAttack&&Object.hasOwn(arcadeAttackFiles,path)){
    fail(head===arcadeAttackFiles[path].after,'unreviewed arcade attack object '+path);
    head=arcadeAttackFiles[path].before;
  }
  if(era.setPullup&&Object.hasOwn(setPullupFiles,path)){
    fail(head===setPullupFiles[path].after,'unreviewed set pullup object '+path);
    head=setPullupFiles[path].before;
  }
  if(era.deflectionTrail&&Object.hasOwn(deflectionTrailFiles,path)){
    fail(head===deflectionTrailFiles[path].after,'unreviewed deflection trail object '+path);
    head=deflectionTrailFiles[path].before;
  }
  if(era.carrierTurn&&Object.hasOwn(carrierTurnFiles,path)){
    fail(head===carrierTurnFiles[path].after,'unreviewed carrier turn object '+path);
    head=carrierTurnFiles[path].before;
  }
  if(era.rimCloseout&&Object.hasOwn(rimCloseoutFiles,path)){
    fail(head===rimCloseoutFiles[path].after,'unreviewed rim closeout object '+path);
    head=rimCloseoutFiles[path].before;
  }
  if(era.defensiveSwitches&&Object.hasOwn(defensiveSwitchesFiles,path)){
    fail(head===defensiveSwitchesFiles[path].after,'unreviewed defensive switches object '+path);
    head=defensiveSwitchesFiles[path].before;
  }
  if(era.jumperGatherBrake&&Object.hasOwn(jumperGatherBrakeFiles,path)){
    fail(head===jumperGatherBrakeFiles[path].after,'unreviewed jumper gather brake object '+path);
    head=jumperGatherBrakeFiles[path].before;
  }
  if(era.pressureOutletPass&&Object.hasOwn(pressureOutletPassFiles,path)){
    fail(head===pressureOutletPassFiles[path].after,'unreviewed pressure outlet pass object '+path);
    head=pressureOutletPassFiles[path].before;
  }
  if(era.clutchContestedGather&&Object.hasOwn(clutchContestedGatherFiles,path)){
    fail(head===clutchContestedGatherFiles[path].after,'unreviewed clutch contested gather object '+path);
    head=clutchContestedGatherFiles[path].before;
  }
  if(era.clutchScoreSelection&&Object.hasOwn(clutchScoreSelectionFiles,path)){
    fail(head===clutchScoreSelectionFiles[path].after,'unreviewed clutch score selection object '+path);
    head=clutchScoreSelectionFiles[path].before;
  }
  if(era.deepShotFrame&&Object.hasOwn(deepShotFrameFiles,path)){
    fail(head===deepShotFrameFiles[path].after,'unreviewed deep shot framing object '+path);
    head=deepShotFrameFiles[path].before;
  }
  if(era.latePossessionShot&&Object.hasOwn(latePossessionShotFiles,path)){
    fail(head===latePossessionShotFiles[path].after,'unreviewed late possession shot object '+path);
    head=latePossessionShotFiles[path].before;
  }
  if(era.passClock&&Object.hasOwn(passClockFiles,path)){
    fail(head===passClockFiles[path].after,'unreviewed pass clock object '+path);
    head=passClockFiles[path].before;
  }
  if(era.deadlineAudio&&Object.hasOwn(deadlineAudioFiles,path)){
    fail(head===deadlineAudioFiles[path].after,'unreviewed deadline audio object '+path);
    head=deadlineAudioFiles[path].before;
  }
  if(era.decimalClock&&Object.hasOwn(decimalClockFiles,path)){
    fail(head===decimalClockFiles[path].after,'unreviewed decimal clock object '+path);
    head=decimalClockFiles[path].before;
  }
  if(era.clutchCpu&&Object.hasOwn(clutchCpuFiles,path)){
    fail(head===clutchCpuFiles[path].after,'unreviewed clutch cpu object '+path);
    head=clutchCpuFiles[path].before;
  }
  if(era.shotWindowAudio&&Object.hasOwn(shotWindowAudioFiles,path)){
    fail(head===shotWindowAudioFiles[path].after,'unreviewed shot window audio object '+path);
    head=shotWindowAudioFiles[path].before;
  }
  if(era.airborneLooseFloor&&Object.hasOwn(airborneLooseFloorFiles,path)){
    fail(head===airborneLooseFloorFiles[path].after,'unreviewed airborne loose floor object '+path);
    head=airborneLooseFloorFiles[path].before;
  }
  if(era.possessionRegain&&Object.hasOwn(possessionRegainFiles,path)){
    fail(head===possessionRegainFiles[path].after,'unreviewed possession regain object '+path);
    head=possessionRegainFiles[path].before;
  }
  if(era.offscreenTeammate&&Object.hasOwn(offscreenTeammateFiles,path)){
    fail(head===offscreenTeammateFiles[path].after,'unreviewed offscreen teammate object '+path);
    head=offscreenTeammateFiles[path].before;
  }
  if(era.teammateSpacing&&Object.hasOwn(teammateSpacingFiles,path)){
    fail(head===teammateSpacingFiles[path].after,'unreviewed teammate spacing object '+path);
    head=teammateSpacingFiles[path].before;
  }
  if(era.shotTiming&&Object.hasOwn(shotTimingFiles,path)){
    fail(head===shotTimingFiles[path].after,'unreviewed shot timing object '+path);
    head=shotTimingFiles[path].before;
  }
  if(era.championship&&Object.hasOwn(championshipFiles,path)){
    fail(head===championshipFiles[path].after,'unreviewed championship object '+path);
    head=championshipFiles[path].before;
  }
  if(era.looseContrast&&Object.hasOwn(looseContrastFiles,path)){
    fail(head===looseContrastFiles[path].after,'unreviewed loose contrast object '+path);
    head=looseContrastFiles[path].before;
  }
  if(era.series&&Object.hasOwn(seriesFiles,path)){
    fail(head===seriesFiles[path].after,'unreviewed runback series object '+path);
    head=seriesFiles[path].before;
  }
  if(era.contactIdentity&&Object.hasOwn(contactIdentityFiles,path)){
    fail(head===contactIdentityFiles[path].after,'unreviewed contact identity object '+path);
    head=contactIdentityFiles[path].before;
  }
  if(era.contactVisual&&Object.hasOwn(contactVisualFiles,path)){
    fail(head===contactVisualFiles[path].after,'unreviewed visual-contact object '+path);
    head=contactVisualFiles[path].before;
  }
  if(era.runback&&Object.hasOwn(runbackFiles,path)){
    fail(head===runbackFiles[path].after,'unreviewed runback object '+path);
    head=runbackFiles[path].before;
  }
  if(era.landscape&&Object.hasOwn(landscapeFiles,path)){
    fail(head===landscapeFiles[path].after,'unreviewed landscape object '+path);
    head=landscapeFiles[path].before;
  }
  if(era.contactAudio&&Object.hasOwn(contactAudioFiles,path)){
    fail(head===contactAudioFiles[path].after,'unreviewed contact-audio object '+path);
    head=contactAudioFiles[path].before;
  }
  if(era.final&&Object.hasOwn(finalFiles,path)){
    fail(head===finalFiles[path].after,'unreviewed final-screen object '+path);
    head=finalFiles[path].before;
  }
  if(era.contest&&Object.hasOwn(contestFiles,path)){
    fail(head===contestFiles[path].after,'unreviewed contest framing object '+path);
    head=contestFiles[path].before;
  }
  if(era.touch&&Object.hasOwn(touchFiles,path)){
    fail(head===touchFiles[path].after,'unreviewed touch steering object '+path);
    head=touchFiles[path].before;
  }
  if(era.audio&&Object.hasOwn(audioFiles,path)){
    fail(head===audioFiles[path].after,'unreviewed finish audio object '+path);
    head=audioFiles[path].before;
  }
  if(era.markers&&Object.hasOwn(markerFiles,path)){
    fail(head===markerFiles[path].after,'unreviewed marker object '+path);
    head=markerFiles[path].before;
  }
  if(era.net&&Object.hasOwn(netFiles,path)){
    fail(head===netFiles[path].after,'unreviewed net object '+path);
    head=netFiles[path].before;
  }
  if(era.nox&&Object.hasOwn(noxFiles,path)){
    fail(head===noxFiles[path].after,'unreviewed Nox object '+path);
    head=noxFiles[path].before;
  }
  if(era.windmill&&Object.hasOwn(windmillFiles,path)){
    fail(head===windmillFiles[path].after,'unreviewed windmill object '+path);
    head=windmillFiles[path].before;
  }
  if(era.edge&&Object.hasOwn(edgeFiles,path)){
    fail(head===edgeFiles[path].after,'unreviewed ball outline object '+path);
    head=edgeFiles[path].before;
  }
  if(era.chase&&Object.hasOwn(chaseFiles,path)){
    fail(head===chaseFiles[path].after,'unreviewed chase object '+path);
    head=chaseFiles[path].before;
  }
  if(era.contact&&Object.hasOwn(contactFiles,path)){
    fail(head===contactFiles[path].after,'unreviewed contact object '+path);
    head=contactFiles[path].before;
  }
  if(era.inbound&&Object.hasOwn(inboundFiles,path)){
    fail(head===inboundFiles[path].after,'unreviewed inbound object '+path);
    head=inboundFiles[path].before; // Continue through the original #97 pins.
  }
  if(era.camera&&Object.hasOwn(cameraFiles,path)){
    fail(head===cameraFiles[path].after,'unreviewed camera object '+path);
    previousPin(path,original,cameraFiles[path].before,era);
  }else if(era.possession&&Object.hasOwn(game,path)){
    fail(head===game[path].after,'unreviewed live object '+path);
    if(game[path].before===null)fail(original==null,'unexpected predecessor '+path);
    else previousPin(path,original,game[path].before,era);
  }else previousPin(path,original,head,era);
}
