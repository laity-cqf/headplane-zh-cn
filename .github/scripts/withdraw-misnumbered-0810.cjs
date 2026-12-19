// One-time withdrawal explicitly requested when correcting 0.8.10 to 0.8.5.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { execFileSync } = require("node:child_process");

const REPOSITORY = "laity-cqf/headplane-zh-cn";
const OLD = "sha256:34065f36624a5b75023772565d7e3978410ae8fbdd2c1c8ea6f191c221fd9d91";
const PRESERVED = "sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533";
const DIGESTS = [
  OLD,
  "sha256:643f529996d927a6134ed7d69c3dad351b1a3d66a2ff901a5db6f9a8d2ae5a6c",
  "sha256:3100b9bfae2e42a476f50b36dde77a86948c0449890f8f2a551ea30d2a2e4ca9",
  "sha256:d3e920f596830776ff2dab15e6139958d3fa05f25c1da4e3f67ea09992765e4a",
  "sha256:193c00e562a6513fec80432284c20e332d098767e335634e3b1a00c833c5f689",
];
const gh = (...args) =>
  execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();

function deletionPlan(versions) {
  const selected = versions.filter((version) => DIGESTS.includes(version.name));
  assert.equal(selected.length, DIGESTS.length, "Find exactly the five original manifests");
  assert.equal(new Set(selected.map((version) => version.name)).size, DIGESTS.length);
  for (const version of selected) {
    assert.ok(
      version.metadata.container.tags.every((tag) => tag === "v0.8.10"),
      "Never delete a manifest shared by another tag",
    );
    assert.ok(Number.isSafeInteger(version.id) && version.id > 0);
  }
  return selected.sort((a, b) => DIGESTS.indexOf(a.name) - DIGESTS.indexOf(b.name));
}

async function main() {
  assert.equal(process.env.GITHUB_REPOSITORY, REPOSITORY);
  assert.equal(process.env.GITHUB_REF_NAME, "main");
  assert.equal(process.env.WITHDRAW_TAG, "v0.8.10-zh");
  const state = JSON.parse(readFileSync(".github/fork-release.json", "utf8"));
  assert.equal(state.channel, "development");
  assert.equal(state.communityRelease.version, "0.8.5");
  const release = JSON.parse(gh("api", `repos/${REPOSITORY}/releases/tags/v0.8.4-zh`));
  assert.equal(release.immutable, true);
  assert.equal(release.draft, false);
  const releases = JSON.parse(
    gh("api", "--paginate", "--slurp", `repos/${REPOSITORY}/releases?per_page=100`),
  ).flat();
  assert.ok(
    !releases.some((item) => item.tag_name === "v0.8.10-zh"),
    "Withdraw the mistaken GitHub release first",
  );
  const tokenResponse = await fetch(
    "https://ghcr.io/token?service=ghcr.io&scope=" +
      encodeURIComponent(`repository:${REPOSITORY}:pull,push`),
    {
      headers: {
        Authorization:
          "Basic " +
          Buffer.from(process.env.GITHUB_ACTOR + ":" + process.env.GH_TOKEN).toString("base64"),
      },
    },
  );
  assert.ok(tokenResponse.ok);
  const { token } = await tokenResponse.json();
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept:
      "application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json",
  };
  async function manifest(tag) {
    return fetch(`https://ghcr.io/v2/${REPOSITORY}/manifests/${tag}`, {
      headers,
      signal: AbortSignal.timeout(30_000),
    });
  }
  const original = await manifest("v0.8.4");
  assert.ok(original.ok);
  assert.equal(original.headers.get("docker-content-digest"), PRESERVED);
  const originalIndex = await original.json();
  assert.ok(
    originalIndex.manifests.every((item) => !DIGESTS.includes(item.digest)),
    "Never remove a child used by preserved 0.8.4",
  );
  // Use the exact immutable index bytes so aliases retain the original digest.
  const source = await manifest("v0.8.4");
  assert.ok(source.ok);
  const raw = await source.text();
  for (const alias of ["latest", "0.8"]) {
    const before = await manifest(alias);
    assert.ok(before.ok);
    assert.ok(
      [OLD, PRESERVED].includes(before.headers.get("docker-content-digest")),
      "Unexpected alias destination",
    );
    const put = await fetch(`https://ghcr.io/v2/${REPOSITORY}/manifests/${alias}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": source.headers.get("content-type"),
      },
      body: raw,
      signal: AbortSignal.timeout(30_000),
    });
    assert.equal(put.status, 201, "Restore default alias to original 0.8.4");
    const verified = await manifest(alias);
    assert.ok(verified.ok);
    assert.equal(verified.headers.get("docker-content-digest"), PRESERVED);
  }
  const versions = JSON.parse(
    gh(
      "api",
      "--paginate",
      "--slurp",
      "users/laity-cqf/packages/container/headplane-zh-cn/versions?per_page=100",
    ),
  ).flat();
  for (const version of deletionPlan(versions)) {
    gh(
      "api",
      "--method",
      "DELETE",
      `users/laity-cqf/packages/container/headplane-zh-cn/versions/${version.id}`,
    );
    console.log("Deleted explicitly selected erroneous 0.8.10 manifest", version.id, version.name);
  }
  const withdrawn = await manifest("v0.8.10");
  assert.equal(withdrawn.status, 404);
  const body = await withdrawn.json();
  assert.ok(
    body.errors?.length &&
      body.errors.every((error) => ["NAME_UNKNOWN", "MANIFEST_UNKNOWN"].includes(error.code)),
  );
  for (const tag of ["latest", "0.8", "v0.8.4"]) {
    const response = await manifest(tag);
    assert.ok(response.ok);
    assert.equal(response.headers.get("docker-content-digest"), PRESERVED);
  }
  console.log(
    "Wrong 0.8.10 image removed; defaults restored to original 0.8.4 while 0.8.5 is blocked by GitHub tag immutability",
  );
}

module.exports = { deletionPlan, DIGESTS };
if (require.main === module)
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
