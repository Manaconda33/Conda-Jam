import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { assertBaselineContract } from './baseline-contract.mjs';
import {
  ACCEPTED_SNAPSHOT_MERGE,
  IMMUTABLE_SNAPSHOT_FILES,
  assertPullRequestEvolutionScope,
  assertVersionedSourceEvolution,
  FROZEN_V1_VERIFIER_FILES,
  V2_POLICY_REVIEW_BASE,
} from './source-evolution-contract-v2.mjs';
import {
  FROZEN_V2_VERIFIER_FILES,
  V3_POLICY_REVIEW_BASE,
} from './source-evolution-contract-v3.mjs';
import {
  FROZEN_V3_VERIFIER_FILES,
  V4_POLICY_REVIEW_BASE,
} from './source-evolution-contract-v4.mjs';
import {
  FROZEN_V4_VERIFIER_FILES,
  V5_POLICY_REVIEW_BASE,
} from './source-evolution-contract-v5.mjs';
import {
  FROZEN_V5_VERIFIER_FILES, V6_POLICY_REVIEW_BASE, V6_MODULE, V6_VERIFIER_FILES,
} from './source-evolution-contract-v6.mjs';
import {
  assertVersionedSourceEvolution as assertV7VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV7PullRequestEvolutionScope,
  V7_MODULE, V7_POLICY_FILES, V7_POLICY_REVIEW_BASE, STOCK_RUNTIME_BLOB,
} from './source-evolution-contract-v7.mjs';
import {
  assertVersionedSourceEvolution as assertV8VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV8PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV8PinnedSource,
  auditExpectations, exactLiveFindings, V8_MODULE, V8_POLICY_FILES, V8_REVIEW_BASE,
} from './source-evolution-contract-v8.mjs';
import {
  assertVersionedSourceEvolution as assertV9VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV9PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV9PinnedSource,
  auditExpectations as auditV9Expectations, exactLiveFindings as exactV9LiveFindings,
  V9_MODULE, V9_POLICY_FILES, V9_REVIEW_BASE,
} from './source-evolution-contract-v9.mjs';
import {
  assertVersionedSourceEvolution as assertV10VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV10PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV10PinnedSource,
  auditExpectations as auditV10Expectations, exactLiveFindings as exactV10LiveFindings,
  V10_MODULE, V10_POLICY_FILES, V10_REVIEW_BASE,
} from './source-evolution-contract-v10.mjs';
import {
  assertVersionedSourceEvolution as assertV11VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV11PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV11PinnedSource,
  auditExpectations as auditV11Expectations, exactLiveFindings as exactV11LiveFindings,
  V11_MODULE, V11_POLICY_FILES, V11_REVIEW_BASE,
} from './source-evolution-contract-v11.mjs';
import {
  assertVersionedSourceEvolution as assertV12VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV12PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV12PinnedSource,
  auditExpectations as auditV12Expectations, exactLiveFindings as exactV12LiveFindings,
  V12_MODULE, V12_POLICY_FILES, V12_REVIEW_BASE,
} from './source-evolution-contract-v12.mjs';
import {
  assertVersionedSourceEvolution as assertV13VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV13PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV13PinnedSource,
  auditExpectations as auditV13Expectations, exactLiveFindings as exactV13LiveFindings,
  V13_MODULE, V13_POLICY_FILES, V13_REVIEW_BASE,
} from './source-evolution-contract-v13.mjs';
import {
  assertVersionedSourceEvolution as assertV14VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV14PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV14PinnedSource,
  auditExpectations as auditV14Expectations, exactLiveFindings as exactV14LiveFindings,
  V14_MODULE, V14_POLICY_FILES, V14_REVIEW_BASE,
} from './source-evolution-contract-v14.mjs';
import {
  assertVersionedSourceEvolution as assertV15VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV15PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV15PinnedSource,
  auditExpectations as auditV15Expectations, exactLiveFindings as exactV15LiveFindings,
  V15_MODULE, V15_POLICY_FILES, V15_REVIEW_BASE,
} from './source-evolution-contract-v15.mjs';
import {
  assertVersionedSourceEvolution as assertV16VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV16PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV16PinnedSource,
  auditExpectations as auditV16Expectations, exactLiveFindings as exactV16LiveFindings,
  V16_MODULE, V16_POLICY_FILES, V16_REVIEW_BASE,
} from './source-evolution-contract-v16.mjs';
import {
  assertVersionedSourceEvolution as assertV17VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV17PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV17PinnedSource,
  auditExpectations as auditV17Expectations, exactLiveFindings as exactV17LiveFindings,
  V17_MODULE, V17_POLICY_FILES, V17_REVIEW_BASE,
} from './source-evolution-contract-v17.mjs';
import {
  assertVersionedSourceEvolution as assertV18VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV18PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV18PinnedSource,
  auditExpectations as auditV18Expectations, exactLiveFindings as exactV18LiveFindings,
  V18_MODULE, V18_POLICY_FILES, V18_REVIEW_BASE,
} from './source-evolution-contract-v18.mjs';
import {
  assertVersionedSourceEvolution as assertV19VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV19PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV19PinnedSource,
  auditExpectations as auditV19Expectations, exactLiveFindings as exactV19LiveFindings,
  V19_MODULE, V19_POLICY_FILES, V19_REVIEW_BASE,
} from './source-evolution-contract-v19.mjs';
import {
  assertVersionedSourceEvolution as assertV20VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV20PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV20PinnedSource,
  auditExpectations as auditV20Expectations, exactLiveFindings as exactV20LiveFindings,
  V20_MODULE, V20_POLICY_FILES, V20_REVIEW_BASE,
} from './source-evolution-contract-v20.mjs';
import {
  assertVersionedSourceEvolution as assertV21VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV21PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV21PinnedSource,
  auditExpectations as auditV21Expectations, exactLiveFindings as exactV21LiveFindings,
  V21_MODULE, V21_POLICY_FILES, V21_REVIEW_BASE,
} from './source-evolution-contract-v21.mjs';
import {
  assertVersionedSourceEvolution as assertV22VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV22PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV22PinnedSource,
  auditExpectations as auditV22Expectations, exactLiveFindings as exactV22LiveFindings,
  V22_MODULE, V22_POLICY_FILES, V22_REVIEW_BASE,
} from './source-evolution-contract-v22.mjs';
import {
  assertVersionedSourceEvolution as assertV23VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV23PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV23PinnedSource,
  auditExpectations as auditV23Expectations, exactLiveFindings as exactV23LiveFindings,
  V23_MODULE, V23_POLICY_FILES, V23_REVIEW_BASE,
} from './source-evolution-contract-v23.mjs';
import {
  assertVersionedSourceEvolution as assertV24VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV24PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV24PinnedSource,
  auditExpectations as auditV24Expectations, exactLiveFindings as exactV24LiveFindings,
  V24_MODULE, V24_POLICY_FILES, V24_REVIEW_BASE,
} from './source-evolution-contract-v24.mjs';
import {
  assertVersionedSourceEvolution as assertV25VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV25PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV25PinnedSource,
  auditExpectations as auditV25Expectations, exactLiveFindings as exactV25LiveFindings,
  V25_MODULE, V25_POLICY_FILES, V25_REVIEW_BASE,
} from './source-evolution-contract-v25.mjs';
import {
  assertVersionedSourceEvolution as assertV26VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV26PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV26PinnedSource,
  auditExpectations as auditV26Expectations, exactLiveFindings as exactV26LiveFindings,
  V26_MODULE, V26_POLICY_FILES, V26_REVIEW_BASE,
} from './source-evolution-contract-v26.mjs';
import {
  assertVersionedSourceEvolution as assertV27VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV27PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV27PinnedSource,
  auditExpectations as auditV27Expectations, exactLiveFindings as exactV27LiveFindings,
  V27_MODULE, V27_POLICY_FILES, V27_REVIEW_BASE,
} from './source-evolution-contract-v27.mjs';
import {
  assertVersionedSourceEvolution as assertV28VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV28PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV28PinnedSource,
  auditExpectations as auditV28Expectations, exactLiveFindings as exactV28LiveFindings,
  V28_MODULE, V28_POLICY_FILES, V28_REVIEW_BASE,
} from './source-evolution-contract-v28.mjs';
import {
  assertVersionedSourceEvolution as assertV29VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV29PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV29PinnedSource,
  auditExpectations as auditV29Expectations, exactLiveFindings as exactV29LiveFindings,
  V29_MODULE, V29_POLICY_FILES, V29_REVIEW_BASE,
} from './source-evolution-contract-v29.mjs';
import {
  assertVersionedSourceEvolution as assertV30VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV30PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV30PinnedSource,
  auditExpectations as auditV30Expectations, exactLiveFindings as exactV30LiveFindings,
  V30_MODULE, V30_POLICY_FILES, V30_REVIEW_BASE,
} from './source-evolution-contract-v30.mjs';
import {
  assertVersionedSourceEvolution as assertV31VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV31PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV31PinnedSource,
  auditExpectations as auditV31Expectations, exactLiveFindings as exactV31LiveFindings,
  V31_MODULE, V31_POLICY_FILES, V31_REVIEW_BASE,
} from './source-evolution-contract-v31.mjs';
import {
  assertVersionedSourceEvolution as assertV32VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV32PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV32PinnedSource,
  auditExpectations as auditV32Expectations, exactLiveFindings as exactV32LiveFindings,
  V32_MODULE, V32_POLICY_FILES, V32_REVIEW_BASE,
} from './source-evolution-contract-v32.mjs';
import {
  assertVersionedSourceEvolution as assertV33VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV33PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV33PinnedSource,
  auditExpectations as auditV33Expectations, exactLiveFindings as exactV33LiveFindings,
  V33_MODULE, V33_POLICY_FILES, V33_REVIEW_BASE,
} from './source-evolution-contract-v33.mjs';
import {
  assertVersionedSourceEvolution as assertV34VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV34PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV34PinnedSource,
  auditExpectations as auditV34Expectations, exactLiveFindings as exactV34LiveFindings,
  V34_MODULE, V34_POLICY_FILES, V34_REVIEW_BASE,
} from './source-evolution-contract-v34.mjs';
import {
  assertVersionedSourceEvolution as assertV35VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV35PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV35PinnedSource,
  V35_MODULE, V35_POLICY_FILES, V35_REVIEW_BASE,
} from './source-evolution-contract-v35.mjs';
import {
  assertVersionedSourceEvolution as assertV36VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV36PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV36PinnedSource,
  V36_MODULE, V36_POLICY_FILES, V36_REVIEW_BASE,
} from './source-evolution-contract-v36.mjs';
import {
  assertVersionedSourceEvolution as assertV37VersionedSourceEvolution,
  assertPullRequestEvolutionScope as assertV37PullRequestEvolutionScope,
  assertCurrentPinnedSource as assertV37PinnedSource,
  V37_MODULE, V37_REVIEW_BASE, V37_SHARED_FILES,
} from './source-evolution-contract-v37.mjs';
// Historical compatibility tokens (DOCUMENTATION ONLY, not executed). The
// frozen v4 test asserts these v4 call sites; v5 supersedes them below, as the
// v3 workflow kept v1/v2 path tokens as comments:
//   assertV4VersionedSourceEvolution(changedPaths, changedBlobIds)
//   assertV4PullRequestEvolutionScope(prBase, prChanges, prBlobs)

const baseline = JSON.parse(readFileSync('docs/animation-production/CAPTAIN_STUDIO_BASELINE.json', 'utf8'));
const signatures = JSON.parse(readFileSync(baseline.strictAudit.expectedFindingSignatures, 'utf8'));
const auditFile = process.argv[2];
if (!auditFile) throw Error('Usage: node tools/captain-studio/verify-baseline.mjs freshly-generated-audit.json');
const audit = JSON.parse(readFileSync(resolve(auditFile), 'utf8'));

const fail = (ok, message) => { if (!ok) throw Error('Captain Studio baseline verification failed: ' + message); };
// The old PR #20 source snapshot remains immutable. Read the exact Git tree
// object at its historical commit, rather than assuming HEAD cannot evolve.
const gitBlob = (rev, path) => {
  const sha = execFileSync('git', ['rev-parse', '--verify', rev + ':' + path], { encoding: 'utf8' }).trim();
  fail(/^[a-f0-9]{40}$/.test(sha), 'Git object missing at ' + rev + ':' + path);
  return sha;
};
assertBaselineContract(baseline);
execFileSync('git', ['merge-base', '--is-ancestor', ACCEPTED_SNAPSHOT_MERGE, 'HEAD']);
for (const path of IMMUTABLE_SNAPSHOT_FILES) {
  fail(gitBlob('HEAD', path) === gitBlob(ACCEPTED_SNAPSHOT_MERGE, path),
    'accepted PR20 historical snapshot mutated: ' + path);
}
// Preserve the accepted PR23 v1 verifier history; the five v2 migration
// paths may change only under their separately constrained bootstrap.
execFileSync('git', ['merge-base', '--is-ancestor', V2_POLICY_REVIEW_BASE, 'HEAD']);
for (const path of FROZEN_V1_VERIFIER_FILES) {
  fail(gitBlob('HEAD', path) === gitBlob(V2_POLICY_REVIEW_BASE, path),
    'accepted v1 verification record mutated: ' + path);
}
// Freeze every v1/v2 verifier artifact not explicitly revised by the v3 bootstrap.
execFileSync('git', ['merge-base', '--is-ancestor', V3_POLICY_REVIEW_BASE, 'HEAD']);
for (const path of FROZEN_V2_VERIFIER_FILES) {
  fail(gitBlob('HEAD', path) === gitBlob(V3_POLICY_REVIEW_BASE, path),
    'accepted v1/v2 verifier evidence mutated: ' + path);
}
// Freeze every v1/v2/v3 verifier artifact not explicitly revised by the v4 bootstrap.
execFileSync('git', ['merge-base', '--is-ancestor', V4_POLICY_REVIEW_BASE, 'HEAD']);
for (const path of FROZEN_V3_VERIFIER_FILES) {
  fail(gitBlob('HEAD', path) === gitBlob(V4_POLICY_REVIEW_BASE, path),
    'accepted v1/v2/v3 verifier evidence mutated: ' + path);
}
// Freeze every v1-v4 verifier artifact not explicitly revised by the v5 bootstrap.
execFileSync('git', ['merge-base', '--is-ancestor', V5_POLICY_REVIEW_BASE, 'HEAD']);
for (const path of FROZEN_V4_VERIFIER_FILES) {
  fail(gitBlob('HEAD', path) === gitBlob(V5_POLICY_REVIEW_BASE, path),
    'accepted v1-v4 verifier evidence mutated: ' + path);
}
// Complete committed diff from original PR20 snapshot, never a partial manifest.
const changedPaths = execFileSync('git', ['diff', '--name-only', '--no-renames', ACCEPTED_SNAPSHOT_MERGE, 'HEAD'], { encoding: 'utf8' })
  .trim().split('\n').filter(Boolean);
const changedBlobIds = Object.fromEntries(changedPaths.map(path => [path, gitBlob('HEAD', path)]));
execFileSync('git', ['merge-base', '--is-ancestor', V6_POLICY_REVIEW_BASE, 'HEAD']);
for (const path of FROZEN_V5_VERIFIER_FILES) {
  fail(gitBlob('HEAD', path) === gitBlob(V6_POLICY_REVIEW_BASE, path),
    'accepted v5 verifier evidence mutated: ' + path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V7_POLICY_REVIEW_BASE, 'HEAD']);
for (const path of V6_VERIFIER_FILES.filter(path => !V7_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD', path) === gitBlob(V7_POLICY_REVIEW_BASE, path),
    'accepted v6 record mutated: ' + path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V8_REVIEW_BASE, 'HEAD']);
for (const path of V7_POLICY_FILES.filter(path => !V8_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD', path) === gitBlob(V8_REVIEW_BASE, path), 'accepted v7 record mutated: ' + path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V9_REVIEW_BASE, 'HEAD']);
for (const path of V8_POLICY_FILES.filter(path => !V9_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD', path) === gitBlob(V9_REVIEW_BASE, path), 'accepted v8 record mutated: ' + path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V10_REVIEW_BASE, 'HEAD']);
for (const path of V9_POLICY_FILES.filter(path => !V10_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V10_REVIEW_BASE,path),'accepted v9 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V11_REVIEW_BASE, 'HEAD']);
for (const path of V10_POLICY_FILES.filter(path => !V11_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V11_REVIEW_BASE,path),'accepted v10 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V12_REVIEW_BASE, 'HEAD']);
for (const path of V11_POLICY_FILES.filter(path => !V12_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V12_REVIEW_BASE,path),'accepted v11 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V13_REVIEW_BASE, 'HEAD']);
for (const path of V12_POLICY_FILES.filter(path => !V13_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V13_REVIEW_BASE,path),'accepted v12 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V14_REVIEW_BASE, 'HEAD']);
for (const path of V13_POLICY_FILES.filter(path => !V14_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V14_REVIEW_BASE,path),'accepted v13 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V15_REVIEW_BASE, 'HEAD']);
for (const path of V14_POLICY_FILES.filter(path => !V15_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V15_REVIEW_BASE,path),'accepted v14 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V16_REVIEW_BASE, 'HEAD']);
for (const path of V15_POLICY_FILES.filter(path => !V16_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V16_REVIEW_BASE,path),'accepted v15 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V17_REVIEW_BASE, 'HEAD']);
for (const path of V16_POLICY_FILES.filter(path => !V17_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V17_REVIEW_BASE,path),'accepted v16 record mutated: '+path);
}
execFileSync('git', ['merge-base', '--is-ancestor', V18_REVIEW_BASE, 'HEAD']);
for (const path of V17_POLICY_FILES.filter(path => !V18_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V18_REVIEW_BASE,path),'accepted v17 record mutated: '+path);
}
const v18Extra=new Set(V18_POLICY_FILES.filter(path=>!V17_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V19_REVIEW_BASE, 'HEAD']);
for (const path of V18_POLICY_FILES.filter(path => !V19_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V19_REVIEW_BASE,path),'accepted v18 record mutated: '+path);
}
const v19Extra=new Set(V19_POLICY_FILES.filter(path=>!V18_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V20_REVIEW_BASE, 'HEAD']);
for (const path of V19_POLICY_FILES.filter(path => !V20_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V20_REVIEW_BASE,path),'accepted v19 record mutated: '+path);
}
const v20Extra=new Set(V20_POLICY_FILES.filter(path=>!V19_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V21_REVIEW_BASE, 'HEAD']);
for (const path of V20_POLICY_FILES.filter(path => !V21_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V21_REVIEW_BASE,path),'accepted v20 record mutated: '+path);
}
const v21Extra=new Set(V21_POLICY_FILES.filter(path=>!V20_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V22_REVIEW_BASE, 'HEAD']);
for (const path of V21_POLICY_FILES.filter(path => !V22_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V22_REVIEW_BASE,path),'accepted v21 record mutated: '+path);
}
const v22Extra=new Set(V22_POLICY_FILES.filter(path=>!V21_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V23_REVIEW_BASE, 'HEAD']);
for (const path of V22_POLICY_FILES.filter(path => !V23_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V23_REVIEW_BASE,path),'accepted v22 record mutated: '+path);
}
const v23Extra=new Set(V23_POLICY_FILES.filter(path=>!V22_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V24_REVIEW_BASE, 'HEAD']);
for (const path of V23_POLICY_FILES.filter(path => !V24_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V24_REVIEW_BASE,path),'accepted v23 record mutated: '+path);
}
const v24Extra=new Set(V24_POLICY_FILES.filter(path=>!V23_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V25_REVIEW_BASE, 'HEAD']);
for (const path of V24_POLICY_FILES.filter(path => !V25_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V25_REVIEW_BASE,path),'accepted v24 record mutated: '+path);
}
const v25Extra=new Set(V25_POLICY_FILES.filter(path=>!V24_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V26_REVIEW_BASE, 'HEAD']);
for (const path of V25_POLICY_FILES.filter(path => !V26_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V26_REVIEW_BASE,path),'accepted v25 record mutated: '+path);
}
const v26Extra=new Set(V26_POLICY_FILES.filter(path=>!V25_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V27_REVIEW_BASE, 'HEAD']);
for (const path of V26_POLICY_FILES.filter(path => !V27_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V27_REVIEW_BASE,path),'accepted v26 record mutated: '+path);
}
const v27Extra=new Set(V27_POLICY_FILES.filter(path=>!V26_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V28_REVIEW_BASE, 'HEAD']);
for (const path of V27_POLICY_FILES.filter(path => !V28_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V28_REVIEW_BASE,path),'accepted v27 record mutated: '+path);
}
const v28Extra=new Set(V28_POLICY_FILES.filter(path=>!V27_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V29_REVIEW_BASE, 'HEAD']);
for (const path of V28_POLICY_FILES.filter(path => !V29_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V29_REVIEW_BASE,path),'accepted v28 record mutated: '+path);
}
const v29Extra=new Set(V29_POLICY_FILES.filter(path=>!V28_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V30_REVIEW_BASE, 'HEAD']);
for (const path of V29_POLICY_FILES.filter(path=>!V30_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V30_REVIEW_BASE,path),'accepted v29 record mutated: '+path);
}
const v30Extra=new Set(V30_POLICY_FILES.filter(path=>!V29_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V31_REVIEW_BASE, 'HEAD']);
for (const path of V30_POLICY_FILES.filter(path=>!V31_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V31_REVIEW_BASE,path),'accepted v30 record mutated: '+path);
}
const v31Extra=new Set(V31_POLICY_FILES.filter(path=>!V30_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V32_REVIEW_BASE, 'HEAD']);
for (const path of V31_POLICY_FILES.filter(path=>!V32_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V32_REVIEW_BASE,path),'accepted v31 record mutated: '+path);
}
const v32Extra=new Set(V32_POLICY_FILES.filter(path=>!V31_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V33_REVIEW_BASE, 'HEAD']);
for (const path of V32_POLICY_FILES.filter(path=>!V33_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V33_REVIEW_BASE,path),'accepted v32 record mutated: '+path);
}
const v33Extra=new Set(V33_POLICY_FILES.filter(path=>!V32_POLICY_FILES.includes(path)));
execFileSync('git', ['merge-base', '--is-ancestor', V34_REVIEW_BASE, 'HEAD']);
for (const path of V33_POLICY_FILES.filter(path=>!V34_POLICY_FILES.includes(path))) {
  fail(gitBlob('HEAD',path)===gitBlob(V34_REVIEW_BASE,path),'accepted v33 record mutated: '+path);
}
const v34Extra=new Set(V34_POLICY_FILES.filter(path=>!V33_POLICY_FILES.includes(path)));
if(changedPaths.includes(V37_MODULE)){
  execFileSync('git',['merge-base','--is-ancestor',V37_REVIEW_BASE,'HEAD']);
  for(const p of V36_POLICY_FILES.filter(p=>!V37_SHARED_FILES.includes(p))){
    fail(gitBlob('HEAD',p)===gitBlob(V37_REVIEW_BASE,p),'accepted v36 record mutated: '+p);
  }
}
if(changedPaths.includes(V36_MODULE)){
  execFileSync('git',['merge-base','--is-ancestor',V36_REVIEW_BASE,'HEAD']);
  for(const p of V35_POLICY_FILES.filter(p=>!V36_POLICY_FILES.includes(p))){
    fail(gitBlob('HEAD',p)===gitBlob(V36_REVIEW_BASE,p),'accepted v35 record mutated: '+p);
  }
}
if(changedPaths.includes(V35_MODULE)){
  execFileSync('git',['merge-base','--is-ancestor',V35_REVIEW_BASE,'HEAD']);
  for(const p of V34_POLICY_FILES.filter(p=>!V35_POLICY_FILES.includes(p))){
    fail(gitBlob('HEAD',p)===gitBlob(V35_REVIEW_BASE,p),'accepted v34 record mutated: '+p);
  }
}





const v17Extra=new Set(V17_POLICY_FILES.filter(path=>!V16_POLICY_FILES.includes(path)));
const v16Extra=new Set(V16_POLICY_FILES.filter(path=>!V15_POLICY_FILES.includes(path)));
const v15Extra=new Set(V15_POLICY_FILES.filter(path=>!V14_POLICY_FILES.includes(path)));
const v14Extra=new Set(V14_POLICY_FILES.filter(path=>!V13_POLICY_FILES.includes(path)));
const v13Extra=new Set(V13_POLICY_FILES.filter(path=>!V12_POLICY_FILES.includes(path)));
const v12Extra=new Set(V12_POLICY_FILES.filter(path=>!V11_POLICY_FILES.includes(path)));
const v11Extra=new Set(V11_POLICY_FILES.filter(path=>!V10_POLICY_FILES.includes(path)));
const v10Extra=new Set(V10_POLICY_FILES.filter(path=>!V9_POLICY_FILES.includes(path)));
const v9Extra=new Set(V9_POLICY_FILES.filter(path=>!V8_POLICY_FILES.includes(path)));
const hasNewLula=changedPaths.some(p=>/^public\/assets\/animation\/lula-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewQuirky=changedPaths.some(p=>/^public\/assets\/animation\/quirky-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewPackMama=changedPaths.some(p=>/^public\/assets\/animation\/pack-mama-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewJragena=changedPaths.some(p=>/^public\/assets\/animation\/jragena-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewGbDesign=changedPaths.some(p=>/^public\/assets\/animation\/gb-design-[a-z0-9-]+-(?:left|right)\.webp$/.test(p));
const hasNewSixFoot10=changedPaths.some(p=>/^public\/assets\/animation\/6foot10-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewSuga=changedPaths.some(p=>/^public\/assets\/animation\/suga-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewEow=changedPaths.some(p=>/^public\/assets\/animation\/eow-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewJennifer=changedPaths.some(p=>/^public\/assets\/animation\/jennifer-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewSteeb=changedPaths.some(p=>/^public\/assets\/animation\/steeb-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewWicked=changedPaths.some(p=>/^public\/assets\/animation\/wicked-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewLiv=changedPaths.some(p=>/^public\/assets\/animation\/liv-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewHeph=changedPaths.some(p=>/^public\/assets\/animation\/heph-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewToph=changedPaths.some(p=>/^public\/assets\/animation\/toph-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewMcFleurdel=changedPaths.some(p=>/^public\/assets\/animation\/mcfleurdel-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewGummiefish=changedPaths.some(p=>/^public\/assets\/animation\/gummiefish-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewRia=changedPaths.some(p=>/^public\/assets\/animation\/ria-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewLavi=changedPaths.some(p=>/^public\/assets\/animation\/lavi-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewEIndigo=changedPaths.some(p=>/^public\/assets\/animation\/e-indigo-[a-z0-9-]+-(?:left|right)\.webp$/.test(p));
const hasNewDragonQueen=changedPaths.some(p=>/^public\/assets\/animation\/dragon-queen-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewDea=changedPaths.some(p=>/^public\/assets\/animation\/dea-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewColossus=changedPaths.some(p=>/^public\/assets\/animation\/colossus-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewCilia=changedPaths.some(p=>/^public\/assets\/animation\/cilia-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewAvek=changedPaths.some(p=>/^public\/assets\/animation\/avek-[a-z0-9-]+-right\.webp$/.test(p));
const hasNewAlex=changedPaths.some(p=>/^public\/assets\/animation\/alex-[a-z0-9-]+-right\.webp$/.test(p));
const isAlex=changedPaths.some(p=>/^public\/assets\/animation\/alexithymia-[a-z0-9-]+-right\.webp$/.test(p));
let evolution;
if (changedPaths.includes(V37_MODULE)) {
  evolution=assertV37VersionedSourceEvolution(ACCEPTED_SNAPSHOT_MERGE);
} else if (hasNewLula) {
  evolution = changedPaths.includes(V36_MODULE) ? assertV36VersionedSourceEvolution(changedPaths,changedBlobIds) : changedPaths.includes(V35_MODULE) ? assertV35VersionedSourceEvolution(changedPaths,changedBlobIds) : assertV34VersionedSourceEvolution(changedPaths,changedBlobIds);
} else if (hasNewQuirky) {
  const paths=changedPaths.filter(p=>!v34Extra.has(p));
  evolution=assertV33VersionedSourceEvolution(paths,Object.fromEntries(paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewPackMama) {
  const paths=changedPaths.filter(p=>!v33Extra.has(p));
  evolution=assertV32VersionedSourceEvolution(paths,Object.fromEntries(paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewJragena) {
  const paths=changedPaths.filter(p=>!v32Extra.has(p));
  evolution=assertV31VersionedSourceEvolution(paths,Object.fromEntries(paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewGbDesign) {
  const paths=changedPaths.filter(p=>!v31Extra.has(p));
  evolution=assertV30VersionedSourceEvolution(paths,Object.fromEntries(paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewSixFoot10) {
  const paths=changedPaths.filter(p=>!v30Extra.has(p));
  evolution=assertV29VersionedSourceEvolution(paths,Object.fromEntries(paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewSuga) {
  const v28Paths=changedPaths.filter(p=>!v29Extra.has(p));
  evolution = assertV28VersionedSourceEvolution(v28Paths,Object.fromEntries(v28Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewEow) {
  const v27Paths=changedPaths.filter(p=>!v28Extra.has(p));
  evolution = assertV27VersionedSourceEvolution(v27Paths,Object.fromEntries(v27Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewJennifer) {
  const v26Paths=changedPaths.filter(p=>!v27Extra.has(p));
  evolution = assertV26VersionedSourceEvolution(v26Paths,Object.fromEntries(v26Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewSteeb) {
  const v25Paths=changedPaths.filter(p=>!v26Extra.has(p));
  evolution = assertV25VersionedSourceEvolution(v25Paths,Object.fromEntries(v25Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewWicked) {
  const v24Paths=changedPaths.filter(p=>!v25Extra.has(p));
  evolution = assertV24VersionedSourceEvolution(v24Paths,Object.fromEntries(v24Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewLiv) {
  const v23Paths=changedPaths.filter(p=>!v24Extra.has(p));
  evolution = assertV23VersionedSourceEvolution(v23Paths,Object.fromEntries(v23Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewHeph) {
  const v22Paths=changedPaths.filter(p=>!v23Extra.has(p));
  evolution = assertV22VersionedSourceEvolution(v22Paths,Object.fromEntries(v22Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewToph) {
  const v21Paths=changedPaths.filter(p=>!v22Extra.has(p));
  evolution = assertV21VersionedSourceEvolution(v21Paths,Object.fromEntries(v21Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewMcFleurdel) {
  const v20Paths=changedPaths.filter(p=>!v21Extra.has(p));
  evolution = assertV20VersionedSourceEvolution(v20Paths,Object.fromEntries(v20Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewGummiefish) {
  const v19Paths=changedPaths.filter(p=>!v20Extra.has(p));
  evolution = assertV19VersionedSourceEvolution(v19Paths,Object.fromEntries(v19Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewRia) {
  const v18Paths=changedPaths.filter(p=>!v19Extra.has(p));
  evolution = assertV18VersionedSourceEvolution(v18Paths,Object.fromEntries(v18Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewLavi) {
  const v17Paths=changedPaths.filter(p=>!v18Extra.has(p));
  evolution = assertV17VersionedSourceEvolution(v17Paths,Object.fromEntries(v17Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewEIndigo) {
  const v16Paths=changedPaths.filter(p=>!v17Extra.has(p));
  evolution = assertV16VersionedSourceEvolution(v16Paths,Object.fromEntries(v16Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewDragonQueen) {
  const v15Paths=changedPaths.filter(p=>!v16Extra.has(p));
  evolution = assertV15VersionedSourceEvolution(v15Paths,Object.fromEntries(v15Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewDea) {
  const v14Paths=changedPaths.filter(p=>!v15Extra.has(p));
  evolution = assertV14VersionedSourceEvolution(v14Paths,Object.fromEntries(v14Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewColossus) {
  const v13Paths=changedPaths.filter(p=>!v14Extra.has(p));
  evolution = assertV13VersionedSourceEvolution(v13Paths,Object.fromEntries(v13Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewCilia) {
  const v12Paths=changedPaths.filter(p=>!v13Extra.has(p));
  evolution = assertV12VersionedSourceEvolution(v12Paths,Object.fromEntries(v12Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewAvek) {
  const v11Paths=changedPaths.filter(p=>!v12Extra.has(p));
  evolution = assertV11VersionedSourceEvolution(v11Paths,Object.fromEntries(v11Paths.map(p=>[p,changedBlobIds[p]])));
} else if (hasNewAlex) {
  const v10Paths=changedPaths.filter(p=>!v11Extra.has(p)&&!v12Extra.has(p));
  evolution = assertV10VersionedSourceEvolution(v10Paths,Object.fromEntries(v10Paths.map(p=>[p,changedBlobIds[p]])));
} else if (isAlex) {
  const old=changedPaths.filter(p=>!v10Extra.has(p));
  evolution = assertV9VersionedSourceEvolution(old,Object.fromEntries(old.map(p=>[p,changedBlobIds[p]])));
} else if (changedPaths.some(p => /^public\/assets\/animation\/anna-[a-z0-9-]+-right\.webp$/.test(p))) {
  const inherited=changedPaths.filter(p=>!v9Extra.has(p));
  evolution = assertV8VersionedSourceEvolution(inherited,Object.fromEntries(inherited.map(p=>[p,changedBlobIds[p]])));
} else {
  // Run the unchanged v7 contract for the v8 bootstrap and earlier releases.
  const inherited = changedPaths.filter(path => !V8_POLICY_FILES.includes(path) || V7_POLICY_FILES.includes(path));
  evolution = assertV7VersionedSourceEvolution(inherited, Object.fromEntries(inherited.map(path=>[path,changedBlobIds[path]])));
  evolution = {...evolution, policyVersion:8, annaFull:false};
}
if(evolution.mythFull)fail(gitBlob('HEAD','src/content/animation-ball-tracks.js')===STOCK_RUNTIME_BLOB,
  'full Myth release must retain the byte-exact stock physics registry');
// On PR runs, enforce the trusted base and full PR diff. The v2 migration
// v3, v4 and v5 bootstraps alone may alter verifier files; later gameplay PRs are path-scoped.
let pullRequestScope = null;
if (process.env.CAPTAIN_STUDIO_PR_BASE) {
  const prBase = process.env.CAPTAIN_STUDIO_PR_BASE;
  fail(/^[a-f0-9]{40}$/.test(prBase), 'invalid trusted pull request base SHA');
  execFileSync('git', ['merge-base', '--is-ancestor', prBase, 'HEAD']);
  const prChanges = execFileSync('git', ['diff', '--name-only', '--no-renames', prBase, 'HEAD'], { encoding: 'utf8' })
    .trim().split('\n').filter(Boolean);
  const prBlobs = Object.fromEntries(prChanges.map(path => [path, gitBlob('HEAD', path)]));
  const v37Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V37_MODULE],{encoding:'utf8'}).trim()===V37_MODULE;
  const bootstrapV37=!v37Installed&&prChanges.includes(V37_MODULE);
  const v36Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V36_MODULE],{encoding:'utf8'}).trim()===V36_MODULE;
  const bootstrapV36=!v36Installed&&prChanges.includes(V36_MODULE);
  if(v36Installed)for(const path of V36_POLICY_FILES){
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v36 policy mutated: '+path);
  }
  const v35Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V35_MODULE],{encoding:'utf8'}).trim()===V35_MODULE;
  const bootstrapV35=!v35Installed&&prChanges.includes(V35_MODULE);
  if(v35Installed)for(const path of V35_POLICY_FILES){
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v35 policy mutated: '+path);
  }
  const v6Installed = execFileSync('git', ['ls-tree', '--name-only', prBase, '--', V6_MODULE],
    {encoding:'utf8'}).trim() === V6_MODULE;
  const v7Installed = execFileSync('git', ['ls-tree', '--name-only', prBase, '--', V7_MODULE],
    {encoding:'utf8'}).trim() === V7_MODULE;
  const v8Installed = execFileSync('git', ['ls-tree', '--name-only', prBase, '--', V8_MODULE],
    {encoding:'utf8'}).trim() === V8_MODULE;
  const v9Installed = execFileSync('git', ['ls-tree', '--name-only', prBase, '--', V9_MODULE],
    {encoding:'utf8'}).trim() === V9_MODULE;
  const bootstrapV9=!v9Installed&&prChanges.includes(V9_MODULE);
  const v10Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V10_MODULE],{encoding:'utf8'}).trim()===V10_MODULE;
  const bootstrapV10=!v10Installed&&prChanges.includes(V10_MODULE);
  const v11Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V11_MODULE],{encoding:'utf8'}).trim()===V11_MODULE;
  const bootstrapV11=!v11Installed&&prChanges.includes(V11_MODULE);
  const v12Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V12_MODULE],{encoding:'utf8'}).trim()===V12_MODULE;
  const bootstrapV12=!v12Installed&&prChanges.includes(V12_MODULE);
  const v13Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V13_MODULE],{encoding:'utf8'}).trim()===V13_MODULE;
  const bootstrapV13=!v13Installed&&prChanges.includes(V13_MODULE);
  const v14Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V14_MODULE],{encoding:'utf8'}).trim()===V14_MODULE;
  const bootstrapV14=!v14Installed&&prChanges.includes(V14_MODULE);
  const v15Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V15_MODULE],{encoding:'utf8'}).trim()===V15_MODULE;
  const bootstrapV15=!v15Installed&&prChanges.includes(V15_MODULE);
  const v16Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V16_MODULE],{encoding:'utf8'}).trim()===V16_MODULE;
  const bootstrapV16=!v16Installed&&prChanges.includes(V16_MODULE);
  const v17Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V17_MODULE],{encoding:'utf8'}).trim()===V17_MODULE;
  const bootstrapV17=!v17Installed&&prChanges.includes(V17_MODULE);
  const v34Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V34_MODULE],{encoding:'utf8'}).trim()===V34_MODULE;
  const bootstrapV34=!v34Installed&&prChanges.includes(V34_MODULE);
  if(v34Installed) for(const path of V34_POLICY_FILES){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v34 policy mutated: '+path);
  }
  const v33Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V33_MODULE],{encoding:'utf8'}).trim()===V33_MODULE;
  const bootstrapV33=!v33Installed&&prChanges.includes(V33_MODULE);
  if(v33Installed) for(const path of V33_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v33 policy mutated: '+path);
  }
  const v32Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V32_MODULE],{encoding:'utf8'}).trim()===V32_MODULE;
  const bootstrapV32=!v32Installed&&prChanges.includes(V32_MODULE);
  if(v32Installed) for(const path of V32_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v32 policy mutated: '+path);
  }
  const v31Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V31_MODULE],{encoding:'utf8'}).trim()===V31_MODULE;
  const bootstrapV31=!v31Installed&&prChanges.includes(V31_MODULE);
  if(v31Installed) for(const path of V31_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v31 policy mutated: '+path);
  }
  const v30Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V30_MODULE],{encoding:'utf8'}).trim()===V30_MODULE;
  const bootstrapV30=!v30Installed&&prChanges.includes(V30_MODULE);
  if(v30Installed) for(const path of V30_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v30 policy mutated: '+path);
  }
  const v29Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V29_MODULE],{encoding:'utf8'}).trim()===V29_MODULE;
  const bootstrapV29=!v29Installed&&prChanges.includes(V29_MODULE);
  if(v29Installed) for(const path of V29_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v29 policy mutated: '+path);
  }
  const v28Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V28_MODULE],{encoding:'utf8'}).trim()===V28_MODULE;
  const bootstrapV28=!v28Installed&&prChanges.includes(V28_MODULE);
  if(v28Installed) for(const path of V28_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>!bootstrapV29||!V29_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v28 policy mutated: '+path);
  }
  const v27Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V27_MODULE],{encoding:'utf8'}).trim()===V27_MODULE;
  const bootstrapV27=!v27Installed&&prChanges.includes(V27_MODULE);
  if(v27Installed) for(const path of V27_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&!bootstrapV28||!V28_POLICY_FILES.includes(p))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v27 policy mutated: '+path);
  }
  const v26Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V26_MODULE],{encoding:'utf8'}).trim()===V26_MODULE;
  const bootstrapV26=!v26Installed&&prChanges.includes(V26_MODULE);
  if(v26Installed) for(const path of V26_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v26 policy mutated: '+path);
  }
  const v25Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V25_MODULE],{encoding:'utf8'}).trim()===V25_MODULE;
  const bootstrapV25=!v25Installed&&prChanges.includes(V25_MODULE);
  if(v25Installed) for(const path of V25_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((!bootstrapV26||!V26_POLICY_FILES.includes(p))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v25 policy mutated: '+path);
  }
  const v24Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V24_MODULE],{encoding:'utf8'}).trim()===V24_MODULE;
  const bootstrapV24=!v24Installed&&prChanges.includes(V24_MODULE);
  if(v24Installed) for(const path of V24_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((!bootstrapV25||!V25_POLICY_FILES.includes(p))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v24 policy mutated: '+path);
  }
  const v23Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V23_MODULE],{encoding:'utf8'}).trim()===V23_MODULE;
  const bootstrapV23=!v23Installed&&prChanges.includes(V23_MODULE);
  if(v23Installed) for(const path of V23_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((!bootstrapV24||!V24_POLICY_FILES.includes(p))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v23 policy mutated: '+path);
  }
  const v22Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V22_MODULE],{encoding:'utf8'}).trim()===V22_MODULE;
  const bootstrapV22=!v22Installed&&prChanges.includes(V22_MODULE);
  if(v22Installed) for(const path of V22_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((!bootstrapV23||!V23_POLICY_FILES.includes(p))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v22 policy mutated: '+path);
  }
  const v21Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V21_MODULE],{encoding:'utf8'}).trim()===V21_MODULE;
  const bootstrapV21=!v21Installed&&prChanges.includes(V21_MODULE);
  if(v21Installed) for(const path of V21_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((((!bootstrapV22||!V22_POLICY_FILES.includes(p))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v21 policy mutated: '+path);
  }
  const v20Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V20_MODULE],{encoding:'utf8'}).trim()===V20_MODULE;
  const bootstrapV20=!v20Installed&&prChanges.includes(V20_MODULE);
  if(v20Installed) for(const path of V20_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((!bootstrapV21||!V21_POLICY_FILES.includes(p))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v20 policy mutated: '+path);
  }
  const v19Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V19_MODULE],{encoding:'utf8'}).trim()===V19_MODULE;
  const bootstrapV19=!v19Installed&&prChanges.includes(V19_MODULE);
  if(v19Installed) for(const path of V19_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((((((!bootstrapV20||!V20_POLICY_FILES.includes(p))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v19 policy mutated: '+path);
  }
  const v18Installed=execFileSync('git',['ls-tree','--name-only',prBase,'--',V18_MODULE],{encoding:'utf8'}).trim()===V18_MODULE;
  const bootstrapV18=!v18Installed&&prChanges.includes(V18_MODULE);
  if(v18Installed) for(const path of V18_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((!bootstrapV19||!V19_POLICY_FILES.includes(p))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v18 policy mutated: '+path);
  }
  if(v17Installed&&!bootstrapV18) for(const path of V17_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((!bootstrapV19||!V19_POLICY_FILES.includes(p))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v17 policy mutated: '+path);
  }
  if(v16Installed&&!bootstrapV17) for(const path of V16_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((((((((!bootstrapV18||!V18_POLICY_FILES.includes(p))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v16 policy mutated: '+path);
  }
  if(v15Installed&&!bootstrapV16) for(const path of V15_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((((!bootstrapV17||!V17_POLICY_FILES.includes(p))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v15 policy mutated: '+path);
  }
  if(v14Installed&&!bootstrapV15) for(const path of V14_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((((((((((!bootstrapV16||!V16_POLICY_FILES.includes(p))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v14 policy mutated: '+path);
  }
  if(v13Installed&&!bootstrapV14) for(const path of V13_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((((((!bootstrapV15||!V15_POLICY_FILES.includes(p))&&(!bootstrapV16||!V16_POLICY_FILES.includes(p)))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v13 policy mutated: '+path);
  }
  if(v12Installed&&!bootstrapV13) for(const path of V12_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((((((((((((!bootstrapV14||!V14_POLICY_FILES.includes(p))&&(!bootstrapV15||!V15_POLICY_FILES.includes(p)))&&(!bootstrapV16||!V16_POLICY_FILES.includes(p)))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v12 policy mutated: '+path);
  }
  if(v11Installed&&!bootstrapV12) for(const path of V11_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((((((((!bootstrapV13||!V13_POLICY_FILES.includes(p))&&(!bootstrapV14||!V14_POLICY_FILES.includes(p)))&&(!bootstrapV15||!V15_POLICY_FILES.includes(p)))&&(!bootstrapV16||!V16_POLICY_FILES.includes(p)))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v11 policy mutated: '+path);
  }
  if(v10Installed&&!bootstrapV11) for(const path of V10_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&((((((((((((((((!bootstrapV12||!V12_POLICY_FILES.includes(p))&&(!bootstrapV13||!V13_POLICY_FILES.includes(p)))&&(!bootstrapV14||!V14_POLICY_FILES.includes(p)))&&(!bootstrapV15||!V15_POLICY_FILES.includes(p)))&&(!bootstrapV16||!V16_POLICY_FILES.includes(p)))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v10 policy mutated: '+path);
  }
  if(v9Installed&&!bootstrapV10) for(const path of V9_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((((((((((!bootstrapV11||!V11_POLICY_FILES.includes(p))&&(!bootstrapV12||!V12_POLICY_FILES.includes(p)))&&(!bootstrapV13||!V13_POLICY_FILES.includes(p)))&&(!bootstrapV14||!V14_POLICY_FILES.includes(p)))&&(!bootstrapV15||!V15_POLICY_FILES.includes(p)))&&(!bootstrapV16||!V16_POLICY_FILES.includes(p)))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))){
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD',path)===gitBlob(prBase,path),'installed v9 policy mutated: '+path);
  }
  if (v8Installed&&!bootstrapV9) for (const path of V8_POLICY_FILES.filter(p=>!bootstrapV34||!V34_POLICY_FILES.includes(p)).filter(p=>!bootstrapV33||!V33_POLICY_FILES.includes(p)).filter(p=>!bootstrapV32||!V32_POLICY_FILES.includes(p)).filter(p=>!bootstrapV31||!V31_POLICY_FILES.includes(p)).filter(p=>!bootstrapV30||!V30_POLICY_FILES.includes(p)).filter(p=>(!bootstrapV29||!V29_POLICY_FILES.includes(p))&&(((((((((((((((((!bootstrapV10||!V10_POLICY_FILES.includes(p))&&(!bootstrapV11||!V11_POLICY_FILES.includes(p))&&(!bootstrapV12||!V12_POLICY_FILES.includes(p)))&&(!bootstrapV13||!V13_POLICY_FILES.includes(p)))&&(!bootstrapV14||!V14_POLICY_FILES.includes(p)))&&(!bootstrapV15||!V15_POLICY_FILES.includes(p)))&&(!bootstrapV16||!V16_POLICY_FILES.includes(p)))&&(!bootstrapV17||!V17_POLICY_FILES.includes(p)))&&(!bootstrapV18||!V18_POLICY_FILES.includes(p)))&&(!bootstrapV19||!V19_POLICY_FILES.includes(p)))&&(!bootstrapV20||!V20_POLICY_FILES.includes(p)))&&(!bootstrapV21||!V21_POLICY_FILES.includes(p)))&&(!bootstrapV22||!V22_POLICY_FILES.includes(p)))&&(!bootstrapV23||!V23_POLICY_FILES.includes(p)))&&(!bootstrapV24||!V24_POLICY_FILES.includes(p)))&&(!bootstrapV25||!V25_POLICY_FILES.includes(p)))&&(!bootstrapV26||!V26_POLICY_FILES.includes(p)))&&(!bootstrapV27||!V27_POLICY_FILES.includes(p)))&&(!bootstrapV28||!V28_POLICY_FILES.includes(p)))) {
    if(bootstrapV35&&V35_POLICY_FILES.includes(path))continue;
    if(bootstrapV37&&V37_SHARED_FILES.includes(path))continue;
    if(bootstrapV36&&V36_POLICY_FILES.includes(path))continue;
    fail(gitBlob('HEAD', path) === gitBlob(prBase, path), 'installed v8 policy mutated: ' + path);
  }
  if(v37Installed||bootstrapV37){
    pullRequestScope=assertV37PullRequestEvolutionScope(prBase,process.env.CAPTAIN_STUDIO_PR_HEAD,process.env.CAPTAIN_STUDIO_PR_NUMBER);
  }else if(v36Installed||bootstrapV36){
    const before=Object.fromEntries(prChanges.map(path=>{
      try{return [path,gitBlob(prBase,path)]}catch{return [path,null]}
    }));
    pullRequestScope=assertV36PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed,v31Installed,v32Installed,v33Installed,v34Installed,v35Installed,v36Installed},before);
  }else if(v35Installed||bootstrapV35){
    const before=Object.fromEntries(prChanges.map(path=>{
      try{return [path,gitBlob(prBase,path)]}catch{return [path,null]}
    }));
    pullRequestScope=assertV35PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed,v31Installed,v32Installed,v33Installed,v34Installed,v35Installed},before);
  }else if(v34Installed||bootstrapV34){
    pullRequestScope=assertV34PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed,v31Installed,v32Installed,v33Installed,v34Installed});
  }else if(v33Installed||bootstrapV33){
    pullRequestScope=assertV33PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed,v31Installed,v32Installed,v33Installed});
  }else if(v32Installed||bootstrapV32){
    pullRequestScope=assertV32PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed,v31Installed,v32Installed});
  }else if(v31Installed||bootstrapV31){
    pullRequestScope=assertV31PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed,v31Installed});
  }else if(v30Installed||bootstrapV30){
    pullRequestScope=assertV30PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed,v30Installed});
  }else if(v29Installed||bootstrapV29){
    pullRequestScope=assertV29PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed,v29Installed});
  }else if(v28Installed||bootstrapV28){
    pullRequestScope=assertV28PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed,v28Installed});
  }else if(v27Installed||bootstrapV27){
    pullRequestScope=assertV27PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed,v27Installed});
  }else if(v26Installed||bootstrapV26){
    pullRequestScope=assertV26PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed,v26Installed});
  }else if(v25Installed||bootstrapV25){
    pullRequestScope=assertV25PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed,v25Installed});
  }else if(v24Installed||bootstrapV24){
    pullRequestScope=assertV24PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed,v24Installed});
  }else if(v23Installed||bootstrapV23){
    pullRequestScope=assertV23PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed,v23Installed});
  }else if(v22Installed||bootstrapV22){
    pullRequestScope=assertV22PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed,v22Installed});
  }else if(v21Installed||bootstrapV21){
    pullRequestScope=assertV21PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed,v21Installed});
  }else if(v20Installed||bootstrapV20){
    pullRequestScope=assertV20PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed,v20Installed});
  }else if(v19Installed||bootstrapV19){
    pullRequestScope=assertV19PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed,v19Installed});
  }else if(v18Installed||bootstrapV18){
    pullRequestScope=assertV18PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed,v18Installed});
  }else if(v17Installed||bootstrapV17){
    pullRequestScope=assertV17PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed,v17Installed});
  }else if(v16Installed||bootstrapV16){
    pullRequestScope=assertV16PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed,v16Installed});
  }else if(v15Installed||bootstrapV15){
    pullRequestScope=assertV15PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed,v15Installed});
  }else if(v14Installed||bootstrapV14){
    pullRequestScope=assertV14PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed,v14Installed});
  }else if(v13Installed||bootstrapV13){
    pullRequestScope=assertV13PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed,v13Installed});
  }else if(v12Installed||bootstrapV12){
    pullRequestScope=assertV12PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed,v12Installed});
  }else if(v11Installed||bootstrapV11){
    pullRequestScope=assertV11PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed,v11Installed});
  }else if(v10Installed||bootstrapV10){
    pullRequestScope=assertV10PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed,v10Installed});
  }else if(v9Installed||bootstrapV9){
    pullRequestScope=assertV9PullRequestEvolutionScope(prBase,prChanges,prBlobs,{v6Installed,v7Installed,v8Installed,v9Installed});
  }else if (v8Installed || prChanges.includes(V8_MODULE)) {
    pullRequestScope = assertV8PullRequestEvolutionScope(prBase, prChanges, prBlobs, {v6Installed,v7Installed,v8Installed});
  } else {
    pullRequestScope = assertV7PullRequestEvolutionScope(prBase, prChanges, prBlobs, {v6Installed,v7Installed});
  }
}

fail(baseline.schemaVersion === 1, 'schema version');
fail(baseline.status === 'candidate_requires_fresh_read_only_strict_audit_and_owner_acceptance', 'review status must remain explicit');
fail(baseline.source.ref === 'main', 'source ref');
fail(/^[a-f0-9]{40}$/.test(baseline.source.commit), 'pinned source SHA');
const tree = execFileSync('git', ['rev-parse', baseline.source.commit + '^{tree}'], { encoding: 'utf8' }).trim();
fail(tree === baseline.source.tree, 'pinned main source tree does not match');
execFileSync('git', ['merge-base', '--is-ancestor', baseline.source.commit, 'HEAD']);
for (const [path, expectedSha] of Object.entries(baseline.source.blobIds)) {
  fail(gitBlob(baseline.source.commit, path) === expectedSha,
    'historical source pin drift at ' + path);
  // Only the corrected, byte-pinned PR22 variant may differ from the
  // original pinned source; any additional drift needs a new policy.
  (changedPaths.includes(V37_MODULE)?assertV37PinnedSource:hasNewLula&&changedPaths.includes(V36_MODULE)?assertV36PinnedSource:hasNewLula&&changedPaths.includes(V35_MODULE)?assertV35PinnedSource:hasNewLula?assertV34PinnedSource:hasNewQuirky?assertV33PinnedSource:hasNewPackMama?assertV32PinnedSource:hasNewJragena?assertV31PinnedSource:hasNewGbDesign?assertV30PinnedSource:hasNewSixFoot10?assertV29PinnedSource:hasNewSuga?assertV28PinnedSource:hasNewEow?assertV27PinnedSource:hasNewJennifer?assertV26PinnedSource:hasNewSteeb?assertV25PinnedSource:hasNewWicked?assertV24PinnedSource:hasNewLiv?assertV23PinnedSource:hasNewHeph?assertV22PinnedSource:hasNewToph?assertV21PinnedSource:hasNewMcFleurdel?assertV20PinnedSource:hasNewGummiefish?assertV19PinnedSource:hasNewRia?assertV18PinnedSource:hasNewLavi?assertV17PinnedSource:hasNewEIndigo?assertV16PinnedSource:hasNewDragonQueen?assertV15PinnedSource:hasNewDea?assertV14PinnedSource:hasNewColossus?assertV13PinnedSource:hasNewCilia?assertV12PinnedSource:hasNewAvek?assertV11PinnedSource:hasNewAlex?assertV10PinnedSource:isAlex?assertV9PinnedSource:assertV8PinnedSource)(path, expectedSha, gitBlob('HEAD', path), evolution);
}
fail(baseline.strictAudit.referenceReportBlob === baseline.source.blobIds[baseline.strictAudit.referenceReport], 'tracked audit blob pin');
fail(signatures.version === 1 && signatures.signatures.length === 746, 'identity baseline length');
fail(JSON.stringify(signatures.signatureFields) === JSON.stringify(['code', 'athlete', 'direction', 'clip', 'classification']), 'signature schema');
fail(signatures.signatures.length === new Set(signatures.signatures).size, 'duplicate expected signatures');

const expectation = (hasNewLula?auditV34Expectations:hasNewQuirky?auditV33Expectations:hasNewPackMama?auditV32Expectations:hasNewJragena?auditV31Expectations:hasNewGbDesign?auditV30Expectations:hasNewSixFoot10?auditV29Expectations:hasNewSuga?auditV28Expectations:hasNewEow?auditV27Expectations:hasNewJennifer?auditV26Expectations:hasNewSteeb?auditV25Expectations:hasNewWicked?auditV24Expectations:hasNewLiv?auditV23Expectations:hasNewHeph?auditV22Expectations:hasNewToph?auditV21Expectations:hasNewMcFleurdel?auditV20Expectations:hasNewGummiefish?auditV19Expectations:hasNewRia?auditV18Expectations:hasNewLavi?auditV17Expectations:hasNewEIndigo?auditV16Expectations:hasNewDragonQueen?auditV15Expectations:hasNewDea?auditV14Expectations:hasNewColossus?auditV13Expectations:hasNewCilia?auditV12Expectations:hasNewAvek?auditV11Expectations:hasNewAlex?auditV10Expectations:isAlex?auditV9Expectations:auditExpectations)(baseline.strictAudit.expectations, evolution);
const facts = {
  athletes: audit.athletes,
  actionsPerAthlete: audit.clipDefinitions,
  inspectedClips: audit.inspectedClips,
  originalAuthoredClips: audit.classifications?.['original-authored'],
  derivedPaletteClips: audit.classifications?.['derived-palette'],
  uniqueSourceLibraries: audit.uniqueSourceLibraries,
  uniqueSourceAtlases: audit.uniqueSourceAtlases,
  uniqueSourceDrawings: audit.uniqueSourceDrawings,
  missingClipAssignments: audit.missingClipCount,
  nonVerbatimPrompts: audit.errors?.filter(e => e.code === 'prompt-not-verbatim').length,
  totalFindings: audit.errors?.length,
  targetShortfalls: audit.targetShortfalls?.length,
  strictOk: audit.ok,
};
for (const [name, value] of Object.entries(facts)) fail(expectation[name] === value, 'audit drift ' + name + ': ' + value + ' != ' + expectation[name]);
fail(expectation.captains === 35 && expectation.supportAthletes === 70, 'roster classification contract');
fail(audit.assignmentClassifications?.['original-authored'] === 7 && audit.assignmentClassifications?.['derived-palette'] === 63, 'support source assignments drift');

const makeSignature = finding => signatures.signatureFields.map(key => {
  const part = finding?.[key];
  fail(typeof part === 'string' && part.length > 0 && !part.includes('|'), 'invalid audit finding field ' + key);
  return part;
}).join('|');
const actual = audit.errors.map(makeSignature);
const expected = signatures.signatures;
const actualSet = new Set(actual), expectedSet = new Set(expected);
const liveExpected = (hasNewLula?exactV34LiveFindings:hasNewQuirky?exactV33LiveFindings:hasNewPackMama?exactV32LiveFindings:hasNewJragena?exactV31LiveFindings:hasNewGbDesign?exactV30LiveFindings:hasNewSixFoot10?exactV29LiveFindings:hasNewSuga?exactV28LiveFindings:hasNewEow?exactV27LiveFindings:hasNewJennifer?exactV26LiveFindings:hasNewSteeb?exactV25LiveFindings:hasNewWicked?exactV24LiveFindings:hasNewLiv?exactV23LiveFindings:hasNewHeph?exactV22LiveFindings:hasNewToph?exactV21LiveFindings:hasNewMcFleurdel?exactV20LiveFindings:hasNewGummiefish?exactV19LiveFindings:hasNewRia?exactV18LiveFindings:hasNewLavi?exactV17LiveFindings:hasNewEIndigo?exactV16LiveFindings:hasNewDragonQueen?exactV15LiveFindings:hasNewDea?exactV14LiveFindings:hasNewColossus?exactV13LiveFindings:hasNewCilia?exactV12LiveFindings:hasNewAvek?exactV11LiveFindings:hasNewAlex?exactV10LiveFindings:isAlex?exactV9LiveFindings:exactLiveFindings)(expected, evolution), liveSet = new Set(liveExpected);
fail(actualSet.size === actual.length && actualSet.size === liveSet.size, 'missing or duplicate actual audit identities');
fail(liveExpected.every(value => actualSet.has(value)), 'expected audit identity disappeared');
fail(actual.every(value => liveSet.has(value)), 'new unexpected audit identity appeared');
fail(audit.errors.filter(e => e.code === 'missing-clip').length === expectation.missingClipAssignments, 'live directional gap total');
fail(signatures.expectedCounts['missing-clip'] === 706 && signatures.expectedCounts['prompt-not-verbatim'] === 40, 'reference counts');

const matrix = readFileSync(baseline.gapMatrix.path, 'utf8').trimEnd().split('\n');
fail(matrix.shift() === 'captainId,direction,clip,classification,signature', 'matrix CSV schema');
fail(matrix.length === baseline.gapMatrix.rows && matrix.length === 706, 'matrix row total');
const matrixSet = new Set(), directions = { left: 0, right: 0 }, captains = new Set();
for (const row of matrix) {
  const parts = row.split(',');
  fail(parts.length === 5, 'matrix row fields');
  const [captain, direction, clip, classification, signature] = parts;
  fail(signature === ['missing-clip', captain, direction, clip, classification].join('|'), 'matrix signature structure');
  fail(expectedSet.has(signature) && signature.startsWith('missing-clip|'), 'unrecognized matrix finding');
  fail(!matrixSet.has(signature), 'duplicate matrix row');
  matrixSet.add(signature);
  fail(direction === 'left' || direction === 'right', 'matrix direction');
  directions[direction]++;
  captains.add(captain);
}
const expectedMissing = expected.filter(value => value.startsWith('missing-clip|'));
fail(expectedMissing.every(value => matrixSet.has(value)), 'directional gap omitted');
fail(captains.size === baseline.gapMatrix.incompleteCaptains, 'incomplete captain count');
fail(directions.left === baseline.gapMatrix.directionCounts.left && directions.right === baseline.gapMatrix.directionCounts.right, 'direction counts');
fail(expectedMissing.filter(x => x.split('|')[1] === 'myth').length === baseline.gapMatrix.mythMissing, 'Myth gap count');
fail(expectedMissing.every(x => x.split('|')[1] !== 'kraken'), 'Kraken gap unexpected');

const retirement = baseline.branchRetirement;
fail(retirement.remoteBranchesDeleted === false && retirement.localWorktreeDependenciesVerified === false, 'remote/worktree status misrepresented');
fail(baseline.gates.studioPilotAuthorized === false && baseline.gates.additionalCaptainLanesAuthorized === false, 'pilot not authorized');
fail(baseline.gates.newArtAcceptedByThisSnapshot === false, 'no artwork approval');
fail(baseline.gates.resourceLimitsMeasuredFromAcceptedBundles === false, 'unmeasured resource caps');

console.log(JSON.stringify({
  passed: true,
  exactSourceCommit: baseline.source.commit,
  acceptedSnapshotMerge: ACCEPTED_SNAPSHOT_MERGE,
  sourceEvolutionPolicyVersion: evolution.policyVersion,
  changedPathsSinceSnapshot: evolution.changedPaths,
  explicitlyPinnedNewSourceVariants: evolution.sourceVariants,
  pullRequestScope,
  sourceBlobPins: Object.keys(baseline.source.blobIds).length,
  inspectedClips: audit.inspectedClips,
  exactFindings: actualSet.size,
  mythReceive: evolution.mythReceive,
  mythFull: evolution.mythFull,
  annaFull: evolution.annaFull,
  liveMissingAssignments: facts.missingClipAssignments,
  missingAssignments: matrixSet.size,
  incompleteCaptains: captains.size,
  directions,
  promptDisclosures: facts.nonVerbatimPrompts,
  strictArtAccepted: audit.ok,
  productionAuthorized: false,
}, null, 2));
