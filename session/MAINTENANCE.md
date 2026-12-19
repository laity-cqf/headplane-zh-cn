# Community maintenance manual

## Current decision (2026-12-19)

The maintainer explicitly authorized advancing to the next unused version if 0.8.10 is unavailable. Deleted immutable GitHub release tags 0.8.5–0.8.10 remain permanently reserved, so use **v0.8.11-zh** (image **v0.8.11**). Retain the accepted features, original 0.8.4 interface and English/Simplified Chinese controls, actual upstream 0.8.2 base and reviewed 0.8.3 backports. Main stays development/publicationReady=false. Tag only clean stable source after exact-commit Build/Translations/Docs pass; Release must also pass real Headscale acceptance on both architectures, anonymous pulls and immutable asset verification. 0.8.10 is fully withdrawn; backups are for audit only and do not authorize restoring its reserved tag or the prototype rebuild. Preserve 0.8.4 and earlier assets. No production deployment or automatic upstream synchronization.

## Withdrawal and retained assets

Explicit exception authorized for this rollback: delete v0.8.5 through v0.8.9 releases, Git tags, container versions and associated manifests, including the later preview image. Move latest and 0.8 to the original v0.8.4 image. Retain v0.8.4 and earlier releases, images, tags and assets. Do not rebuild old versions or rewrite commit history. Deleted immutable release tags cannot be recreated; advance only as explicitly authorized by the maintainer.

Keep only main and stable as long-lived branches; main remains channel=development and cannot publish. Set publicationReady=false on both branches and suspend Upstream sync. Keep exactly five workflows; remove the temporary cleanup entry after completion.

## Routine maintenance

Read session/README.md and the latest HISTORY.md entries, then inspect status, worktrees and relevant files. Preserve local changes. Never commit ydzw, ui-mockups, .workbuddy, .cache or credentials. Source rollback does not imply production rollback; leave services and data volumes alone without deployment authorization.

Use the Node/pnpm engines in package.json. Run pnpm test:unit for each change and real Headscale integration tests for route/server changes. Record missing Go/Docker as a limitation and verify GitHub CI; never substitute a fake Headscale. Expected action failures use ActionError.

The retained 0.8.4 feature, deployment, credential, compatibility, build, translation and release-recovery procedures are in [.github/FORK_SETUP.zh-CN.md](../.github/FORK_SETUP.zh-CN.md). Future upgrade/release procedures there remain suspended until explicitly resumed.

## Completion records

Update the session entry and history with actual commits, checks, image state and unresolved work. Update both manuals when lasting decisions change. Retain LICENSE, upstream attribution and the unofficial notice.
