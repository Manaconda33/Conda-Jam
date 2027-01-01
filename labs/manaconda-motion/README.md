# Manaconda — accepted motion lab

**Status:** Independent footage-based coverage passed; Manny's hands-on interactive playtest passed January 1, 2027. This is an isolated development checkpoint, not a production integration, roster rollout, or Leo transfer.

- 51 registered motions; 78 source variants observed.
- 29 complete possession variants; 116 native timing cases.
- 14,580 native frame traces and 56,176 actor draws; zero fallbacks.
- Exact accepted game HTML SHA-256: `21ac36e7696d076bd6009fa930e6ce8e899d4dd4683d5fa3c4d65e4932211b25`.
- The all-role lab renders all four athletes with Manaconda motion while retaining original native gameplay, rosters, and stats. The underlying Court-52 assets are reused byte-for-byte from this branch.

## Reproduce the accepted interactive lab

The bank consists of seven versioned ZIPs plus a full-file SHA-256 manifest and a deterministic restoration script. The ZIPs contain the exact accepted HTML and all referenced motion atlases. The script verifies the existing Court-52 production assets rather than duplicating them.

From the repository root (Python 3.9+):

```sh
python labs/manaconda-motion/restore.py ../manaconda-playtest
python -m http.server 8177 --directory ../manaconda-playtest
```

Open http://localhost:8177/ and choose Pro → Tip Off. Desktop: WASD, J shoot/block, K pass/steal, L turbo. Touch: D-pad, Shoot, Pass, Turbo.

The restore script verifies every required file and refuses mismatched inputs. This bank is the frozen baseline for subsequent transfer work. The 116-case register covers the agreed possession scenarios and native input timings, not every possible device/input permutation. Crest/hand/plant-foot overlap and repeated tails remain nonblocking visual watch items. No changes to main or Pages.
