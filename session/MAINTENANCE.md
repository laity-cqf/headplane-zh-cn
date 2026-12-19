# Community maintenance manual

## Current decision (2026-12-19)

On 2026-12-19 the maintainer explicitly corrected the next release to **v0.8.5-zh** (image v0.8.5), following 0.8.4, and requested withdrawal of the mistaken 0.8.10. This explicit instruction overrides the earlier blanket no-reuse rule for the now-absent 0.8.5 tag/image only; it does not restore the old frontend rebuild. Other withdrawn versions still require explicit reuse authorization. Keep the original bilingual interface, actual upstream 0.8.2 base and reviewed 0.8.3 backports. Main remains development/publicationReady=false. The already accepted stable functionality may retain acceptance while release metadata is corrected, but Build/Translations/Docs must pass on the new exact commit before tagging. Back up 0.8.10, publish and verify corrected 0.8.5, then delete only explicitly matched 0.8.10 container manifests. Preserve 0.8.4 and earlier assets. No production deployment, automatic upstream sync or prototype rebuild.

GitHub blocked recreation of v0.8.5-zh with GH013 because that name belonged to a deleted immutable release. The official documentation states that such tag names cannot be reused. No new 0.8.5 release has been published; version metadata and CI are ready, but a different tag spelling requires the maintainer’s choice. The mistaken 0.8.10 GitHub release and remote tag have been removed. A one-time guarded job restores latest/0.8 to the original 0.8.4 digest before deleting only the five backed-up 0.8.10 manifests.

## Withdrawal and retained assets

Explicit exception authorized for this rollback: delete v0.8.5 through v0.8.9 releases, Git tags, container versions and associated manifests, including the later preview image. Move latest and 0.8 to the original v0.8.4 image. Retain v0.8.4 and earlier releases, images, tags and assets. Do not rebuild old versions or rewrite commit history. Reuse of 0.8.5 is explicitly authorized for the correction above; other withdrawn versions need explicit authorization.

Keep only main and stable as long-lived branches; main remains channel=development and cannot publish. Set publicationReady=false on both branches and suspend Upstream sync. Keep exactly five workflows; remove the temporary cleanup entry after completion.

## Routine maintenance

Read session/README.md and the latest HISTORY.md entries, then inspect status, worktrees and relevant files. Preserve local changes. Never commit ydzw, ui-mockups, .workbuddy, .cache or credentials. Source rollback does not imply production rollback; leave services and data volumes alone without deployment authorization.

Use the Node/pnpm engines in package.json. Run pnpm test:unit for each change and real Headscale integration tests for route/server changes. Record missing Go/Docker as a limitation and verify GitHub CI; never substitute a fake Headscale. Expected action failures use ActionError.

The retained 0.8.4 feature, deployment, credential, compatibility, build, translation and release-recovery procedures are in [.github/FORK_SETUP.zh-CN.md](../.github/FORK_SETUP.zh-CN.md). Future upgrade/release procedures there remain suspended until explicitly resumed.

## Completion records

Update the session entry and history with actual commits, checks, image state and unresolved work. Update both manuals when lasting decisions change. Retain LICENSE, upstream attribution and the unofficial notice.
