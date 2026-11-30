# V7 follow-up: JavaScript MIME for ES modules

The unbundled browser smoke test for Myth showed that the actual local game server sent the new `.mjs` renderer as `application/octet-stream`. Chromium rejects the script before game startup. Reproduced against the same server with the candidate, not just the static bundle. Serving `.mjs` as `text/javascript; charset=utf-8` restores the startup and roster smoke in Chromium. Standalone bundling already worked.

This separate four-path repair pins the exact server blob on the installed V7 base and does not change any of the 129 approved Myth paths, gameplay, historical audit, preview configuration, or gates. Once this repair is installed, the same Myth candidate is retested through the complete browser gate before release.
