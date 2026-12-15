# Captain Studio v37 · possession presentation

PR #98 installs seven verification files. PR #97 alone changes the game. Both require normal two-parent merges in this order.

- The prior main commit is `798be139e528e20ef80c995c4b6cbf7384bda6b5`, tree `a85a1f38cfcea5074d7e4064e532d22f85a2a18f`.
- The reviewed #98 head must have `f3d8f9aab240143a3e9166fc8999c135b2ee78a0` as its sole parent. That draft is a direct child of prior main.
- The game head is `176bc52db6e6797d06ec2ea28a190b987800f8fc`, tree `53e007871668e8937a8bfff29df1e703860729b8`, with prior main as its sole parent.
- [The manifest](POSSESSION_V37_APPROVED_PINS.json) pins both Git objects for each of the five changes. A null predecessor means the path must be absent. The cumulative audit retains v36 on the historical tree and checks the complete subsequent delta, including art, timing, roster and save files.

## Independent release procedure

Main has no enforced protection at review time. A maintainer must perform these checks separately. CI cannot prevent direct pushes, concurrent base changes, replacement of a workflow or a merge made outside this procedure.

1. Independently review the **entire** #98 diff against prior main, including the new workflow. Record the exact reviewed head and tree outside the branch. The proposed verifier cannot approve its own installation. Verify the seven file paths, modes and blobs, the ordered GitHub test merge parents and its tree. Require current successful scope, historical audit, full game and Captain Studio verification runs for that exact pull request revision.
2. Immediately before merging, re-read main, PR identity, head, mergeability, test merge and check results. Stop on drift. Use GitHub's merge endpoint with `merge_method=merge` and `sha` set to the recorded head. The SHA condition covers the head only. Confirm the returned commit equals live main and #98's recorded merge. Its parents must be prior main then the reviewed head, and its tree must equal the reviewed tree.
3. Reopen #97 against that installed commit without changing its head. The read-only `pull_request_target` workflow lives on main. It checks the two GitHub PR identities, ancestry, the policy tree excluding its own file, the exact original and merged raw diffs, and the rebuilt release tree. It never checks out or runs candidate files. Check its run on the installed base and match the logged test merge, game head and tree to fresh GitHub data. The separate Pages verification and existing audit and browser jobs must also pass for the fresh event. A prior run or a job name alone is insufficient.
4. Independently reproduce the five-file diff and expected combined tree. Repeat the immediate pre-merge checks for #97 and use the same SHA-conditioned normal merge. Verify its parents are installed main then the exact game head and that the resulting tree matches the recorded combined tree. Confirm the Pages deployment revision and play the published game. Stop on any discrepancy and review a revert against the last verified tree before further publication.
