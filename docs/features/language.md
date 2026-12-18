# Language and release-line maintenance

[简体中文](/zh-CN/features/language)

This page describes the community-maintained `laity-cqf/headplane-zh-cn` fork's **0.8 release line**, based on [tale/headplane](https://github.com/tale/headplane) 0.8.3. It is not an official Chinese release of Headplane, Headscale, or Tailscale. The upstream MIT license and original copyright notices are retained. Community 0.8.8 includes the completed management UI refactor while retaining the stable server, VitePress documentation, configuration and compatibility requirements.

## Current scope

Community 0.8.8 includes grouped desktop and mobile navigation, Overview, device statistics and pagination, independent Subnet routes, Access Control tabs, Auth keys tabs and grouped Settings. Existing permissions, authentication and Headscale version checks apply.

The interface and form messages use Simplified Chinese. Documentation remains available in English and Simplified Chinese at the root and under /0.8/. Commands, product names, identifiers and original diagnostics keep their spelling.

## Choose the interface language

Version 0.8.8 uses Simplified Chinese for sign-in and management pages. Browser language and a previously saved headplane_locale cookie do not change the interface. No cookie cleanup or configuration migration is required. Earlier published releases retain their original language options.

## Check and review changes

Run the release line's checks with its own Node and pnpm requirements:

```bash
pnpm i18n:check
pnpm test:unit
pnpm typecheck
pnpm docs:build
```

`i18n:check` validates only the completed files and document pairs listed in `.github/i18n/scope.json`. It also checks the actual message catalogs, placeholders, hardcoded messages and per-entry review fingerprints. Static checks are accompanied by full source/document coverage and browser review. They do **not** approve Docker runtime or publication acceptance, which have separate acceptance records and CI checks.

Review changed English and Chinese together, format first, then record only reviewed entries:

```bash
pnpm i18n:review --message login.welcome
pnpm i18n:review --file docs/features/language.md
pnpm i18n:review --file app/layout/header.tsx
pnpm i18n:check
```

Options can be repeated. Document pairs use the English path. The check never updates records; reviewing one entry does not approve others. Technical exceptions require an exact key or file and code text plus a reason. The initial `--initialize` option refuses to overwrite an existing baseline.

Static scanning cannot prove translation quality or trace every dynamic message, third-party component or remote terminal output. Check both language flows and review the actual upstream diff. Keep maintenance work on `stable` separate from `main`; merge upstream release-line updates and adapt translations to this line's behavior.

## Publication status

Current acceptance is established by exact-commit CI and each immutable Release manifest; the first-release snapshot is historical only. `pnpm i18n:release` now validates the completed scope; the release workflow also requires successful checks on the exact stable commit before publishing. An accepted candidate is not proof that registry publication has completed.

Release documentation builds keep the upstream root and `/0.8/` archive formats. Branch builds only save temporary Actions artifacts. Formal releases attach bilingual snapshots after acceptance; a docs-only push does not create a release or overwrite earlier attachments. Read the source, run `pnpm docs:dev` locally, or download the matching Release snapshot and serve it over HTTP. No hosted documentation site or hosting credentials are required.

## Fixed maintenance branches and release history

The community fork uses two permanent branches: `main` follows upstream development, and `stable` follows the newest published upstream stable tag. A new upstream version upgrades `stable`; it does not need a new branch. Compatibility and build tools follow the corresponding upstream version.

Community releases use tags such as `v0.8.2-zh`. Each published version retains its source, English/Chinese documentation snapshots, the final multi-architecture image digest and checksums in GitHub Releases. Docker full image tags use `vX.Y.Z`, such as `v0.8.2`; GitHub Release/Git tags retain `-zh`. Full image tags are never reused; `latest` and `0.8` may move. Future releases publish only the final image, retaining amd64/arm64. Source uses GitHub’s built-in ZIP/tar.gz archives; the duplicate custom source attachment is omitted from future releases. Versions follow upstream by default, without a revision suffix. An explicitly requested maintenance release may use a separate community patch version recorded in `.github/fork-release.json`, bound to the real upstream commit with bilingual release notes. Community 0.8.3 is based on upstream 0.8.2 and adds JSON/HuJSON ACL/Grants compatibility. Community 0.8.4 adds the [Headscale 0.29 visual controls](/features/headscale-029), with the same upstream base. Community 0.8.5 updates the upstream base to 0.8.3 and refreshes the admin UI with security fixes. Clear or rebind this override on the next upstream upgrade, and choose an unused community version if its tag is already occupied. Earlier images, tags and attachments remain unchanged. Temporary PR branches are removed after merge.

This is an unofficial community fork, not an official Chinese edition. The upstream MIT license and attribution remain intact. See `session/MAINTENANCE.md` for acceptance gates and the release procedure.

The five workflows are **Build** (compilation, unit/integration tests, Nix and container runtime), **Translations**, **Docs** (root/archive previews), **Upstream sync** and **Release**. Release also handles upload recovery and anonymous image checks. Existing immutable releases and historical debug images remain available.
