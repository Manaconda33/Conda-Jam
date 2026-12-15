# Captain Studio v37 · possession presentation

This review covers one game commit in PR #97. The policy PR changes six verification files. It leaves the game, Pages deployment and existing audit requirements intact.

## Review boundaries

- The approved starting commit is `798be139e528e20ef80c995c4b6cbf7384bda6b5`. Its tree is `a85a1f38cfcea5074d7e4064e532d22f85a2a18f`.
- PR #97 must still point to `176bc52db6e6797d06ec2ea28a190b987800f8fc` with the starting commit as its sole parent and tree `53e007871668e8937a8bfff29df1e703860729b8`.
- [The manifest](POSSESSION_V37_APPROVED_PINS.json) records both Git blob IDs for `src/main.js`, `src/style.css` and `tools/build.mjs`. The other two files, `src/render/possession.js` and `tests/possession.test.js`, must be new. A null predecessor means the path must be absent.
- The original candidate and the GitHub test merge must both match all five records, including add vs. modify status and regular-file modes. Any other path, including art, timings, team data, simulation, saves or verification code, fails the game review.
- The cumulative audit runs v36 on the exact historical tree, then verifies the entire delta to the checked-out commit. The existing historical pin checks, live audit identities, stock ball tracks and full game checks still apply.

## Independent review and release order

1. Review the v37 module, manifest, tests, this document, workflow and baseline verifier together. The module pins the other five policy files. During installation the module itself is the code under review. After installation Git supplies the trusted policy tree. Run `node --test tests/captain-studio-source-evolution-v37.test.js` and check both normal CI workflows.
2. After independent approval and passing checks, merge the policy alone directly onto the starting commit using a squash or normal merge. If main or any reviewed object changes, stop for a new review.
3. Generate a fresh pull request event for #97 against the installed policy. Keep its original head intact. Check the event base, head and GitHub test merge parents, then require all scope, audit, game and Pages verification jobs to pass before merging #97.
4. Verify the Pages deployment revision and play the published game. For a rollback, review a revert of the game change against the installed policy before deployment. The prior game tree is the starting commit above.

A subsequent change needs its own review. v37 does not grant a general gameplay exception.
