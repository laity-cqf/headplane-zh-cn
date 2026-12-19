# Community maintenance manual

## Current decision (2026-12-19)

The maintainer stopped the frontend rebuild and requested that both main and stable restore the product code from v0.8.4-zh. Keep this version until the maintainer explicitly resumes development or releases. This decision supersedes the prototype-based independent frontend and Chinese-only plans in historical entries. Restore the original 0.8.4 pages, English/Simplified Chinese interface and compatibility matrix.

Community version: 0.8.4. Actual upstream Headplane: 0.8.2; keep package.json at the real upstream version. Original source: 28b94da361b005b1d8bca7d42ac0f3c1f4192a07. Original image digest: sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533.

## Withdrawal and retained assets

Explicit exception authorized for this rollback: delete v0.8.5 through v0.8.9 releases, Git tags, container versions and associated manifests, including the later preview image. Move latest and 0.8 to the original v0.8.4 image. Retain v0.8.4 and earlier releases, images, tags and assets. Do not rebuild old versions or rewrite commit history. Never reuse withdrawn version numbers.

Keep only main and stable as long-lived branches; main remains channel=development and cannot publish. Set publicationReady=false on both branches and suspend Upstream sync. Keep exactly five workflows; remove the temporary cleanup entry after completion.

## Routine maintenance

Read session/README.md and the latest HISTORY.md entries, then inspect status, worktrees and relevant files. Preserve local changes. Never commit ydzw, ui-mockups, .workbuddy, .cache or credentials. Source rollback does not imply production rollback; leave services and data volumes alone without deployment authorization.

Use the Node/pnpm engines in package.json. Run pnpm test:unit for each change and real Headscale integration tests for route/server changes. Record missing Go/Docker as a limitation and verify GitHub CI; never substitute a fake Headscale. Expected action failures use ActionError.

The retained 0.8.4 feature, deployment, credential, compatibility, build, translation and release-recovery procedures are in [.github/FORK_SETUP.zh-CN.md](../.github/FORK_SETUP.zh-CN.md). Future upgrade/release procedures there remain suspended until explicitly resumed.

## Completion records

Update the session entry and history with actual commits, checks, image state and unresolved work. Update both manuals when lasting decisions change. Retain LICENSE, upstream attribution and the unofficial notice.
