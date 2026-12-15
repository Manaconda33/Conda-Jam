# Captain Studio v37 · possession presentation

PR #98 installed the original policy. PR #99 changes its source check to a manual dispatch from main. PR #97 alone changes the game. Each release step requires a normal two-parent merge.

- Prior main was 798be139e528e20ef80c995c4b6cbf7384bda6b5, tree a85a1f38cfcea5074d7e4064e532d22f85a2a18f.
- The #98 merge is 14b5ed4bdfa3ccc3322fb2bf09549679c4a79db6, tree 1183ba90d04fd9603f000f8cf678322ccd1be278. Its parents are prior main and 3d0bca5b6187e78bfb40305982c12b0cf32567a8.
- The #99 correction head must be a direct child of that #98 merge on codex/conda-jam-possession-dispatch. The only permitted changes are the source workflow, v37 module, v37 tests and this document.
- The #97 game head stays at 176bc52db6e6797d06ec2ea28a190b987800f8fc, tree 53e007871668e8937a8bfff29df1e703860729b8, with prior main as its sole parent.
- [The manifest](POSSESSION_V37_APPROVED_PINS.json) pins both Git objects for each of the five game changes. A null predecessor means the path must be absent. The cumulative audit retains v36 on the historical tree and checks the complete subsequent delta, including art, timing, roster and save files.

## Independent release procedure

Main has no enforced protection at review time. A maintainer must verify the actual commit IDs and run results separately. CI cannot prevent direct pushes, concurrent base changes, replacement of a workflow or a merge outside this procedure.

1. Independently review all four #99 files against the installed #98 commit. Record the reviewed head, tree and expected combined tree outside the branch. Verify the raw diff, file modes, ordered parents and current CI results for that exact revision. The proposed verifier cannot approve its own installation.
2. Re-read main, PR identity, head, test merge and run results immediately before merging. Stop on drift or failed checks. Use GitHub's normal merge endpoint with the full reviewed head as the SHA condition. Confirm the returned commit equals main and #99's recorded merge. Its parents must be the #98 merge then the reviewed correction head, and its tree must equal the reviewed tree. The SHA condition covers only the head.
3. Wait for #97's GitHub test merge to have the new main and original game head as its ordered parents. Independently verify the five-file diff and reconstruct the combined tree. Require fresh scope, historical audit, browser and Pages verification on this exact merge. Inspect the actual checkout SHA in each log. Replaying a stale run checks the old event.
4. Run the following read-only verification on main. Supply the independently recorded correction head, the current full #97 test merge SHA and the expected combined tree SHA.

~~~sh
gh workflow run possession-source-review.yml --ref main \
  -f reviewed_head="$REVIEWED_HEAD" -f test_merge="$TEST_MERGE" \
  -f release_tree="$RELEASE_TREE"
~~~

5. Require a successful dispatch from the installed main commit. Check the logged head, installed commit, test merge, policy tree and release tree against fresh GitHub data. The check reads PR metadata and Git objects without a checkout or candidate execution.
6. Repeat the immediate pre-merge checks for #97 and use the same SHA-conditioned normal merge. Confirm its parents and combined tree, the Pages deployment revision and live game. Stop on discrepancies and review a revert against the last verified tree before further publication.
