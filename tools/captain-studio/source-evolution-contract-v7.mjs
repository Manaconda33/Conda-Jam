import {
  V6_VERIFIER_FILES, MYTH_RECEIVE_BLOBS,
  assertPullRequestEvolutionScope as assertV6Scope,
  assertVersionedSourceEvolution as assertV6Evolution,
  assertCurrentPinnedSource as assertV6Pin,
  auditExpectations as pilotExpectations,
  exactLiveFindings as pilotFindings,
} from './source-evolution-contract-v6.mjs';

export const V7_MODULE = 'tools/captain-studio/source-evolution-contract-v7.mjs';
export const V7_POLICY_REVIEW_BASE = '36ce9c7fdba79107efc1cf75eb723d24362242aa';
export const V7_POLICY_FILES = Object.freeze([
  '.github/workflows/captain-studio-baseline-verify.yml',
  'docs/animation-production/CAPTAIN_STUDIO_SOURCE_EVOLUTION_V7.md',
  'tests/captain-studio-source-evolution-v5.test.js',
  'tests/captain-studio-source-evolution-v7.test.js',
  V7_MODULE,
  'tools/captain-studio/verify-baseline.mjs',
]);

// v7 follow-up: separately reviewed server MIME repair, no asset pin changes.
export const V7_SERVER_REVIEW_BASE = '1f51fea0fce64a997e9af4fc7284420c12fbced6';
export const SERVER_MODULE_PATH = 'tools/server.mjs';
export const SERVER_MODULE_BLOB = 'b4fc3c524855ccd01598f73dcfd3944996bcacfc';
export const V7_SERVER_REVIEW_PATHS = Object.freeze([
  'docs/animation-production/CAPTAIN_STUDIO_V7_SERVER_MIME.md',
  'tests/captain-studio-source-evolution-v7.test.js',
  V7_MODULE,
  SERVER_MODULE_PATH,
]);

// Exact, complete asset diff reviewed at f008ef279f2ccfa35d00c4a46a60f0b9d4184530.
// Includes source lineage. The simulation registry is deliberately NOT part
// of that diff: it must remain byte-identical to accepted main.
export const STOCK_RUNTIME_BLOB = '0b84140c80b77899b7449f97fc532d76773953cc';
export const FULL_MYTH_BLOBS = Object.freeze({
  "public/assets/animation/manifest.json": "5729b727432d5ec28f841dc0404ea270d45a684b",
  "public/assets/animation/myth-alley-oop-power-right.webp": "df25d4100a61d245db38b6ca34adb714298a3698",
  "public/assets/animation/myth-alley-oop-reverse-right.webp": "7bcd39f03c89d06151488ddf8fb04fe45c459ba8",
  "public/assets/animation/myth-block-right.webp": "19e395d398b503e2ef226bdacfd346cf06c99fd4",
  "public/assets/animation/myth-celebrate-right.webp": "71049fc42f175815845a728c0fa3cd82f4c6ce6a",
  "public/assets/animation/myth-dunk-360-right.webp": "251f690d1df5b85250624216658ef1e49b5dfcad",
  "public/assets/animation/myth-dunk-clutch-right.webp": "dc98b2b9df127b52190821c179d7bb54abbf1b84",
  "public/assets/animation/myth-dunk-double-right.webp": "66efa3fecf3d46c4bf8d4f5cd8138cf64bbb41db",
  "public/assets/animation/myth-dunk-power-right.webp": "a1f1b3340a2a0d16507fd88a976ef8ac7ece2b89",
  "public/assets/animation/myth-dunk-reverse-right.webp": "32b3e50d614d35910226d10db96d760364b18551",
  "public/assets/animation/myth-dunk-scythe-right.webp": "a3dd766001e0fd587a5a845a629b4f28225e2be1",
  "public/assets/animation/myth-dunk-tomahawk-right.webp": "99dce7036ad4cc7692b5246a5c82d2c2e689acc7",
  "public/assets/animation/myth-dunk-windmill-right.webp": "28b8b0dfcce6ffc3a989e60c84e3937a75aaf107",
  "public/assets/animation/myth-fall-right.webp": "24f0e0a02e3eebc95044a9cc282d3d4d41e85f1a",
  "public/assets/animation/myth-layup-reverse-right.webp": "34af8036db5e213a98b4909b8830d4c89daa30b0",
  "public/assets/animation/myth-layup-right.webp": "d2b93e52340f4af1eb64a35c3b2df5899ff9dd07",
  "public/assets/animation/myth-pass-right.webp": "9309480a8dd56d4cc78e2969067de1610cc497ae",
  "public/assets/animation/myth-pickup-right.webp": "5e580685a23ab83d8d2b93c6d7a76600ee4ab45a",
  "public/assets/animation/myth-push-right.webp": "288d5e12ecca4d95d4f507fcc60b1d23a1e8cd1d",
  "public/assets/animation/myth-rebound-right.webp": "3db9ed7e7509b7c60c5d8f1c11f3f6591c06392f",
  "public/assets/animation/myth-steal-right.webp": "553d9ba662de5930aedf89a640b2cff5a7e43553",
  "src/content/animation-assets.js": "03675423c1541ebecaa081a6772ca21dbb31fce5",
  "src/core/simulation.js": "90986d34c6dba69f980ee632bb98ac1a02e858d7",
  "src/main.js": "2bd52b6fd68670ae4039a36cb98690c7b8012971",
  "src/render/animation-sprites.js": "d405f7cb240073a63d68d87e27a65b7935477b9b",
  "src/render/jam-stage.js": "4fd0e7a35965aa2d9f30e98884b2a21735f9a66f",
  "src/render/myth-dunk-scene.mjs": "81138c64d6d2c6812d06640e201702b3445bffd4",
  "tests/myth-ball-presentation.test.js": "45d701f72278903594b239cb16ca25bdbb646bb9",
  "tests/myth-steal-presentation.test.js": "8cedd4039e0ac935426c08a08d9c9d146507489e",
  "tools/build.mjs": "a5f921eb56816668147f5b59628d4a77c7951911",
  "tools/generate-art/studio/myth/alley-oop-power-attempt01/ball-track.json": "5b658e4ca92d7c281c02416ff96fe653bca23328",
  "tools/generate-art/studio/myth/alley-oop-power-attempt01/myth-alley-oop-power-source.png": "bc360cce65d69a8fdb081cfed750d91d0bc9c4be",
  "tools/generate-art/studio/myth/alley-oop-power-attempt01/native-report.json": "a4fc0d256e8ad2473215740b8ba5864622433d62",
  "tools/generate-art/studio/myth/alley-oop-power-attempt01/pack-myth-alley-oop-power.py": "5b41459f161f42e2fddf430b5896009c2bb1b0e1",
  "tools/generate-art/studio/myth/alley-oop-power-attempt01/prompt.txt": "7356cc0aa3bb3d2548fc43aeb58452978e14f6c6",
  "tools/generate-art/studio/myth/alley-oop-reverse-attempt01/ball-track.json": "2a11e7c61128276e9bf86cda6f497c69e1b77cfd",
  "tools/generate-art/studio/myth/alley-oop-reverse-attempt01/myth-alley-oop-reverse-source.png": "bd3fd1a738d67a86026ba9edc2ec35b580e4e737",
  "tools/generate-art/studio/myth/alley-oop-reverse-attempt01/native-report.json": "9395c4e65cb0d48dc73d29a156efd0370c1509af",
  "tools/generate-art/studio/myth/alley-oop-reverse-attempt01/pack-myth-alley-oop-reverse.py": "336290deb8339d3379605bdc74a7332ad6ff27f0",
  "tools/generate-art/studio/myth/alley-oop-reverse-attempt01/prompt.txt": "aca0e28c62c934464ad49e7db31c89b449bb98f5",
  "tools/generate-art/studio/myth/block-attempt01/myth-block-source.png": "74ffa6275b142f7d773cbcf588a32478b3d21c79",
  "tools/generate-art/studio/myth/block-attempt01/pack-myth-block.py": "f34efbdb6227d521e3c4076befa5d7c7b984a833",
  "tools/generate-art/studio/myth/celebrate-attempt01/myth-celebrate-source.png": "b559beff868c8ce91e98fdd93a099d977f4729f0",
  "tools/generate-art/studio/myth/celebrate-attempt01/pack-myth-celebrate.py": "a0e3b2d0ce0371f3cdc1d1f2b3d6252eb2cb450f",
  "tools/generate-art/studio/myth/celebrate-attempt01/prompt.txt": "452aa2ccf3c147b26d73fb1c97167381de0f8717",
  "tools/generate-art/studio/myth/dunk-360-attempt01/ball-track.json": "832be28d96fe9c71cd1a72c7418f5e59a528fe85",
  "tools/generate-art/studio/myth/dunk-360-attempt01/myth-dunk-360-source.png": "f089a6732b38638b57e33f69bfb63d577a102438",
  "tools/generate-art/studio/myth/dunk-360-attempt01/pack-myth-dunk-360.py": "328cc12c95eb8e5a655f655e5bbcd6b1eea37798",
  "tools/generate-art/studio/myth/dunk-360-attempt01/prompt.txt": "5031002d59becd619491fb3dec5ef33418bcaf0f",
  "tools/generate-art/studio/myth/dunk-clutch-attempt01/ball-track.json": "46af72842e774881a673fc6ff6cf9778f6118e00",
  "tools/generate-art/studio/myth/dunk-clutch-attempt01/myth-dunk-clutch-source.png": "ca4bcda29c61368efd935cca18cb5a3292f8ed0c",
  "tools/generate-art/studio/myth/dunk-clutch-attempt01/pack-myth-dunk-clutch.py": "642b947515162b7a3c9a1b5e6abe8cd41b473126",
  "tools/generate-art/studio/myth/dunk-clutch-attempt01/prompt.txt": "c63ae8bc9ff81818ed1996d6acd2e42fb5dfa2ad",
  "tools/generate-art/studio/myth/dunk-double-attempt01/ball-track.json": "9366f65140301753171023ca9a860077b49638a7",
  "tools/generate-art/studio/myth/dunk-double-attempt01/myth-dunk-double-source.png": "c728a19d439e0e76c1ec3a0bd5340892ee167c7c",
  "tools/generate-art/studio/myth/dunk-double-attempt01/pack-myth-dunk-double.py": "89c8dac17aa0ccdfc2617517ceae92f88837c56d",
  "tools/generate-art/studio/myth/dunk-double-attempt01/prompt.txt": "08ed53c23d7bc4776364beb9a97c90cdc0e32652",
  "tools/generate-art/studio/myth/dunk-power-attempt02/ball-track.json": "c12a86058436f4a8cbdf741ed011a8aece0fc46c",
  "tools/generate-art/studio/myth/dunk-power-attempt02/myth-dunk-power-edit.png": "e9d37a31d33a07646341bc0b937ee363d1bf092a",
  "tools/generate-art/studio/myth/dunk-power-attempt02/myth-dunk-power-source.png": "129dd1b3d5f5fc8b8c231b11eeffab3bcc68c260",
  "tools/generate-art/studio/myth/dunk-power-attempt02/pack-myth-dunk-power.py": "375abb8ac8a7842f6aaf46bb4f7ab0cdb7430dac",
  "tools/generate-art/studio/myth/dunk-power-attempt02/parent-prompt.txt": "03902d53ed825caec6391da51c3ae9220a576e77",
  "tools/generate-art/studio/myth/dunk-power-attempt02/prompt.txt": "0eb6b2a54ad52010d93057dc9b09d2d7b82cf4c2",
  "tools/generate-art/studio/myth/dunk-reaim/dunk-reaim-source.zip": "94f9dab1fbd19cc97e2b2afe819b9d1900ae9a57",
  "tools/generate-art/studio/myth/dunk-reverse-attempt01/ball-track.json": "f3941ca43757aae68634a33e014cf49457173b0f",
  "tools/generate-art/studio/myth/dunk-reverse-attempt01/myth-dunk-reverse-source.png": "55e91575c8b5a935c33207e571830331ee66521a",
  "tools/generate-art/studio/myth/dunk-reverse-attempt01/pack-myth-dunk-reverse.py": "09cebff72b1ea3436a412c682e87fcb91b60d595",
  "tools/generate-art/studio/myth/dunk-reverse-attempt01/prompt.txt": "ce05cbba52fd48afd3b7b2e0d743e52cbf16fd38",
  "tools/generate-art/studio/myth/dunk-scythe-attempt01/ball-track.json": "a009f08ad3637739e78fc9b2e5d6dc5106cf81fe",
  "tools/generate-art/studio/myth/dunk-scythe-attempt01/edit-prompt.txt": "d3d147381b2435cd185584616f1e8f785e444f23",
  "tools/generate-art/studio/myth/dunk-scythe-attempt01/myth-dunk-scythe-edit.png": "064099d0dafeac02b231c88b127982e1e5dd249f",
  "tools/generate-art/studio/myth/dunk-scythe-attempt01/myth-dunk-scythe-source.png": "5470d4202aed4d7c02538647692c63376dc41346",
  "tools/generate-art/studio/myth/dunk-scythe-attempt01/pack-myth-dunk-scythe.py": "c4d765522b4cef5cf7459aa2f66e3d20ef938be1",
  "tools/generate-art/studio/myth/dunk-scythe-attempt01/prompt.txt": "0affaba4890b12490ce05b8acff2f83eb3bc5cd6",
  "tools/generate-art/studio/myth/dunk-tomahawk-attempt01/ball-track.json": "efb8268f9066874e8df7db2da5803133f2897f7e",
  "tools/generate-art/studio/myth/dunk-tomahawk-attempt01/myth-dunk-tomahawk-source.png": "d606ed153d93db82351a7fee841f906dd9299b56",
  "tools/generate-art/studio/myth/dunk-tomahawk-attempt01/pack-myth-dunk-tomahawk.py": "717fc345eb72dcd126fc539ac885e9bcfffa0719",
  "tools/generate-art/studio/myth/dunk-tomahawk-attempt01/prompt.txt": "9784f1a10e7d9f8cd26aaf90c29573f9b1631a6c",
  "tools/generate-art/studio/myth/dunk-windmill-attempt02/ball-track.json": "7f291242eae593bc9d32ad5517e23d40a9fa7987",
  "tools/generate-art/studio/myth/dunk-windmill-attempt02/myth-dunk-windmill-edit.png": "267673739c33358b73f5d47c08c2535c9f7a5f7b",
  "tools/generate-art/studio/myth/dunk-windmill-attempt02/myth-dunk-windmill-source.png": "7ece41baffaf7b06c70bc2d26634453a2b9ce397",
  "tools/generate-art/studio/myth/dunk-windmill-attempt02/pack-myth-dunk-windmill.py": "6a188a9d4347187ffa90d1dca743836b81462d38",
  "tools/generate-art/studio/myth/dunk-windmill-attempt02/parent-prompt.txt": "bee06c540c6b0f6c3dfae9cab9c405beb1f64084",
  "tools/generate-art/studio/myth/dunk-windmill-attempt02/prompt.txt": "c421c1eb2e7208a723c9d9d395317b6894391106",
  "tools/generate-art/studio/myth/fall-attempt01/myth-fall-source.png": "15928d9a230f3b0800510d2c755b4cacf9b9c265",
  "tools/generate-art/studio/myth/fall-attempt01/pack-myth-fall.py": "6cd03519fd609d6c4942744002afb9e9235fdbc1",
  "tools/generate-art/studio/myth/fall-attempt01/prompt.txt": "c04db985b905fea36d10c8788f3a3f78802bafee",
  "tools/generate-art/studio/myth/fall-attempt02/myth-fall-forward-source.png": "0a752c92c392992dc0a9f2d13c3e1401b7b670dc",
  "tools/generate-art/studio/myth/fall-attempt02/pack-myth-fall.py": "37b12c511d3aa8ac3fa6f2ecb9d18f3265678252",
  "tools/generate-art/studio/myth/fall-attempt02/prompt.txt": "f067fea469b0fa15df8c10d0977ace999eb69091",
  "tools/generate-art/studio/myth/layup-attempt01/ball-track.json": "d9aa91c8523ca24b07878d8cce3480d70dbdd6af",
  "tools/generate-art/studio/myth/layup-attempt01/myth-layup-source.png": "6d6f5b29845480bf11e459231ee2c51a20e93a85",
  "tools/generate-art/studio/myth/layup-attempt01/pack-myth-layup.py": "b88d87718df50d2426f66c2f51f5f80a7cd70f45",
  "tools/generate-art/studio/myth/layup-attempt01/prompt.txt": "62b1a615edd69dabeb2f4b77fb20723913e2faf6",
  "tools/generate-art/studio/myth/layup-reaim/reaim-source.zip": "8c364c233fb7c267a1ebf85b432e33bce1b41a62",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/ball-track.json": "af04817d8226e94772828e3a7708c8a6daf75a7b",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/center-prompt.txt": "99d3e121585f3240d38fc292432c192b2257ae49",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/myth-layup-reverse-center.png": "5c2fc39753d52077a66725a65ad594fbacf604b9",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/myth-layup-reverse-edit.png": "551360bf39fd4dd0c14b1ebe71c0d372eb100f33",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/myth-layup-reverse-source.png": "86785c56d3fd36cbcfdee57e60cb43c33122ab32",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/pack-myth-layup-reverse.py": "83462499a23f25ac02b25dc5881f49d88d23b46f",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/pair-prompt.txt": "3a4ef25035a036db79ba99fcac108d019ed8a5e4",
  "tools/generate-art/studio/myth/layup-reverse-attempt03/parent-prompt.txt": "4186f5f29d0ff27f2787a0a214d126e2becdda51",
  "tools/generate-art/studio/myth/pass-attempt01/ball-track.json": "93d5f39d5c45fe46b5a5bda3ee12cece32ac3907",
  "tools/generate-art/studio/myth/pass-attempt01/myth-pass-source.png": "6244bffa5809b19b17e7b8bea55e1e7db94488c7",
  "tools/generate-art/studio/myth/pass-attempt01/pack-myth-pass.py": "44149cf06674194747d25337ecd2921907d5571b",
  "tools/generate-art/studio/myth/pass-reaim/chest-pass-reaim-source.zip": "6f4eec34186d2553de063de60a879b50a0dc55d8",
  "tools/generate-art/studio/myth/pickup-attempt01/ball-track.json": "afd8cb158757582772ce5c923d9c00b4b47fa312",
  "tools/generate-art/studio/myth/pickup-attempt01/myth-pickup-parent.png": "52ecb60749c5bad0e6089cb10872f87d7391fa19",
  "tools/generate-art/studio/myth/pickup-attempt01/myth-pickup-source.png": "324c7bd272fd8ba692961eb7de11d1b83e52c5a8",
  "tools/generate-art/studio/myth/pickup-attempt01/pack-myth-pickup.py": "f10cf091c033c4206def1b2416a0110aeddc743b",
  "tools/generate-art/studio/myth/pickup-attempt01/parent-prompt.txt": "c3c12ebb9d1cd2ed01062acce06a0fbfabf71f90",
  "tools/generate-art/studio/myth/pickup-attempt01/prompt.txt": "35c6b7f730756346d4ec23b072461c7770ada783",
  "tools/generate-art/studio/myth/push-attempt01/myth-push-source.png": "a4279292038967a850fbd70930758a971315b638",
  "tools/generate-art/studio/myth/push-attempt01/pack-myth-push.py": "5d1d61b305482a1d42fcf75aba7d7d0feb0faa7b",
  "tools/generate-art/studio/myth/push-attempt01/prompt.txt": "c2a3e3b38e2bdcc4ac43ac7f49cff29744c120cd",
  "tools/generate-art/studio/myth/rebound-attempt01/ball-track.json": "ff4222ad7838a74c95a95918f95e940d2eff64c7",
  "tools/generate-art/studio/myth/rebound-attempt01/myth-rebound-parent.png": "f255db4e982e0b0cbee94c81583ce69b8175abdf",
  "tools/generate-art/studio/myth/rebound-attempt01/myth-rebound-source.png": "7c7590336c303e26b015972c51333d0e780f0a3b",
  "tools/generate-art/studio/myth/rebound-attempt01/pack-myth-rebound.py": "846bd1c09125502e076b495003e72db534f08781",
  "tools/generate-art/studio/myth/rebound-attempt01/parent-prompt.txt": "3bc7c2f9e05e0a4ba3137aa5ecc3786c89ea947c",
  "tools/generate-art/studio/myth/rebound-attempt01/prompt.txt": "7910dddaeb958b59c076027555ea795ef27156a4",
  "tools/generate-art/studio/myth/steal-attempt03/compact-prompt.txt": "d602b9bca189fd18401daae2fe6fad10efd20214",
  "tools/generate-art/studio/myth/steal-attempt03/myth-steal-compact-source.png": "bbe735a10e2de099f3090f9c838693b3500c075a",
  "tools/generate-art/studio/myth/steal-attempt03/myth-steal-high-source.png": "4160d6325328e2be180fcd36520f44f54db47a93",
  "tools/generate-art/studio/myth/steal-attempt03/myth-steal-source.png": "e5d64de49258a7459b4442d6e141c45c71d3ea41",
  "tools/generate-art/studio/myth/steal-attempt03/pack-myth-steal.py": "daff35f1bbd999a2089c25091c06156a83db35dc",
  "tools/generate-art/studio/myth/steal-attempt03/parent-prompt.txt": "1a04e6a3ae0c07baac7dadbd48c038244c14a14e",
  "tools/generate-art/studio/myth/steal-attempt03/prompt.txt": "b7019441a3e8c37a7de221096156bc197b602375"
});

const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const fail = (ok, message) => { if (!ok) throw new Error('Myth full-captain release: ' + message); };
export const MYTH_FINAL_CLIPS = Object.freeze([
  'block','pass','pickup','rebound','celebrate','fall','layup','steal','layup-reverse','push',
  'dunk-power','dunk-windmill','dunk-reverse','dunk-360','dunk-tomahawk','dunk-double','dunk-clutch','dunk-scythe','alley-oop-power','alley-oop-reverse',
].sort());
export const MYTH_RELEASE_SPRITE_PATHS = Object.freeze(MYTH_FINAL_CLIPS.map(k => 'public/assets/animation/myth-'+k+'-right.webp'));
export const AUDIT_REMOVALS = Object.freeze(MYTH_FINAL_CLIPS.map(k => 'missing-clip|myth|right|'+k+'|original-authored'));
export function assertExactRelease(paths, blobs, approved) {
  fail(Array.isArray(paths) && blobs && typeof blobs === 'object' && !Array.isArray(blobs), 'inventory missing');
  const expected=Object.keys(approved).sort(), names=new Set(paths);
  fail(names.size===paths.length && expected.length===paths.length && Object.keys(blobs).length===paths.length, 'inventory size or uniqueness mismatch');
  fail(MYTH_RELEASE_SPRITE_PATHS.every(path=>Object.hasOwn(approved,path)), 'approved inventory omits a Myth clip');
  for(const path of expected)fail(names.has(path) && sha(approved[path]) && Object.hasOwn(blobs,path) && blobs[path]===approved[path], 'unapproved path or blob: '+path);
  return true;
}
export function exactReleaseFindings(pilotLive, fullRelease) {
  if(!fullRelease)return pilotLive;
  const liveSet = new Set(pilotLive);
  fail(liveSet.size===pilotLive.length && AUDIT_REMOVALS.every(s=>liveSet.has(s)), 'invalid pilot findings or missing approved Myth identity');
  const allowed=new Set(AUDIT_REMOVALS);
  return pilotLive.filter(s=>!allowed.has(s));
}

function validate(paths, blobs) {
  fail(Array.isArray(paths) && paths.length && blobs && typeof blobs === 'object' && !Array.isArray(blobs), 'missing complete path/blob inventory');
  fail(new Set(paths).size===paths.length && Object.keys(blobs).length===paths.length && paths.every(p=>Object.hasOwn(blobs,p) && sha(blobs[p])), 'invalid path/blob inventory');
}
const binding = new Set(MYTH_RELEASE_SPRITE_PATHS);
export function assertPullRequestEvolutionScope(base, paths, blobs, {v6Installed=false,v7Installed=false}={}) {
  fail(sha(base), 'invalid trusted PR base');
  validate(paths,blobs);
  if(base===V7_SERVER_REVIEW_BASE && paths.some(p=>V7_SERVER_REVIEW_PATHS.includes(p))) {
    fail(v6Installed && v7Installed && paths.length===V7_SERVER_REVIEW_PATHS.length
      && V7_SERVER_REVIEW_PATHS.every(p=>paths.includes(p)) && blobs[SERVER_MODULE_PATH]===SERVER_MODULE_BLOB,
    'v7 server MIME repair must be standalone and exact');
    return {policyVersion:7,verifierMigration:true,mythReceive:false,mythFull:false};
  }
  fail(!paths.includes(SERVER_MODULE_PATH) && !paths.includes('docs/animation-production/CAPTAIN_STUDIO_V7_SERVER_MIME.md'),
    'server MIME repair requires its pinned review base');
  if(paths.some(p=>V7_POLICY_FILES.includes(p))) {
    fail(base===V7_POLICY_REVIEW_BASE && v6Installed && !v7Installed && paths.length===V7_POLICY_FILES.length && V7_POLICY_FILES.every(p=>paths.includes(p)), 'v7 bootstrap must be standalone on the pinned v6 base');
    return {policyVersion:7,verifierMigration:true,mythReceive:false,mythFull:false};
  }
  if(paths.some(p=>binding.has(p))) {
    fail(v7Installed && v6Installed, 'full Myth release requires installed v7');
    assertExactRelease(paths,blobs,FULL_MYTH_BLOBS);
    return {policyVersion:7,verifierMigration:false,mythReceive:true,mythFull:true};
  }
  return {...assertV6Scope(base,paths,blobs,{v6Installed}),policyVersion:7,mythFull:false};
}
export function assertVersionedSourceEvolution(paths,blobs) {
  validate(paths,blobs);
  const mythFull=paths.some(p=>binding.has(p));
  const mimeRepair=paths.some(p=>p===SERVER_MODULE_PATH||p==='docs/animation-production/CAPTAIN_STUDIO_V7_SERVER_MIME.md');
  fail(!mythFull||mimeRepair,'full Myth requires the tested server MIME repair');
  if(mimeRepair)fail(V7_SERVER_REVIEW_PATHS.every(p=>paths.includes(p)) && blobs[SERVER_MODULE_PATH]===SERVER_MODULE_BLOB,
    'server MIME proof missing or drifted');

  const fullPaths=Object.keys(FULL_MYTH_BLOBS);
  if(mythFull) {
    // Separate the known pinned release diff from earlier authorized history.
    // The two shared manifests are checked against these full pins first,
    // then the accepted pilot version is passed to the unchanged v6 checks.
    assertExactRelease(fullPaths,Object.fromEntries(fullPaths.map(p=>[p,blobs[p]])),FULL_MYTH_BLOBS);
  }
  const consumed=new Set(mythFull?fullPaths:[]);
  const inherited=paths.filter(p=>!V7_SERVER_REVIEW_PATHS.includes(p)&&(!V7_POLICY_FILES.includes(p)||V6_VERIFIER_FILES.includes(p))&&(!consumed.has(p)||Object.hasOwn(MYTH_RECEIVE_BLOBS,p)));
  const inheritedBlobs=Object.fromEntries(inherited.map(p=>[p,mythFull&&consumed.has(p)?MYTH_RECEIVE_BLOBS[p]:blobs[p]]));
  const v6=assertV6Evolution(inherited,inheritedBlobs);
  fail(!mythFull||v6.mythReceive,'full Myth release must preserve the accepted pilot');
  return {...v6,policyVersion:7,changedPaths:paths.length,mythFull};
}
export function assertCurrentPinnedSource(path,original,head,{mythReceive,mythFull}) {
  if(mythFull&&Object.hasOwn(FULL_MYTH_BLOBS,path))fail(head===FULL_MYTH_BLOBS[path],'reviewed Myth source changed: '+path);
  else assertV6Pin(path,original,head,mythReceive);
}
export function exactLiveFindings(historical,{mythReceive,mythFull}) {
  return exactReleaseFindings(pilotFindings(historical,mythReceive),mythFull);
}
export function auditExpectations(historical,{mythReceive,mythFull}) {
  const pilot=pilotExpectations(historical,mythReceive);
  return mythFull?{...pilot,inspectedClips:pilot.inspectedClips+20,originalAuthoredClips:pilot.originalAuthoredClips+20,
    uniqueSourceAtlases:pilot.uniqueSourceAtlases+20,uniqueSourceDrawings:pilot.uniqueSourceDrawings+225,
    missingClipAssignments:pilot.missingClipAssignments-20,totalFindings:pilot.totalFindings-20}:pilot;
}
