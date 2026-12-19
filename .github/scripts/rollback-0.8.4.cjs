const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const expected = [
  {
    id: 1797097940,
    name: "sha256:0b01bc6a3704c10aaf9850769d2f751e813a805e65a8d883a3739f9ff8d38771",
  },
  {
    id: 1797097850,
    name: "sha256:1e774c55c6349c31f10640429dd541d6cf4930ae18e99471b7698e9096d29cf5",
  },
  {
    id: 1797096436,
    name: "sha256:ad43e4c8cbe84d2c45612238193c7e256570a611772db97ee70bbfdfa003741c",
  },
  {
    id: 1797096388,
    name: "sha256:cbc064fb9a2cd11e00f8300eebde443abfc88a7cd497f0f425aba74d69b82277",
  },
  {
    id: 1797096316,
    name: "sha256:7cfbff03d83cafef77415c680132beafae2a3d9299454f52cdbaf0d7d29da44d",
  },
  {
    id: 1797096243,
    name: "sha256:ec9634a48f94096a5d18f3a55ef3699af292aa5b23436f1161eb35f54bd12284",
  },
  {
    id: 1797096170,
    name: "sha256:ee45a0bd7e11588a2e5497f9d9175add5c72f75cc5a993f0fbda1fffef69043a",
  },
  {
    id: 1794086601,
    name: "sha256:f05f709d3dc3b8dbca3865ef72e4a6f1e82443493585f28bbaead3b4640e44c4",
  },
  {
    id: 1794086568,
    name: "sha256:353fb1d9244eddb63cfd12eca5c6d86059903113b91ccb4f4322515460bb27ce",
  },
  {
    id: 1794086250,
    name: "sha256:f78f5e274b06fc8aa5fb1ef888b134e7eacacfca5326c2d316ac29fef19c79e1",
  },
  {
    id: 1794086168,
    name: "sha256:648bebdcb03289f5a31751ff1dc00694629e3089abab9905171730a7cb8bcb29",
  },
  {
    id: 1794086060,
    name: "sha256:c556b4199d7db702aa8234d6fa6e875026784095cd3623bf3fdf19e26b3005ac",
  },
  {
    id: 1794086014,
    name: "sha256:9f19cb9cd6bc561d3de8f49a6c1c4d6d567b030cd9cb8cb225d5cd65e4484fae",
  },
  {
    id: 1794085900,
    name: "sha256:59f604c32106b83d1d2fe41f7afcfa1daffb615270aec823c1a608c39fd0606c",
  },
  {
    id: 1793737091,
    name: "sha256:6d17982a5955dc9356de3d82328037f8b2e04bc68f8abd719bcdb9ab2b588ba9",
  },
  {
    id: 1787138615,
    name: "sha256:7f142162030d76b44231584ba52d19e5e8b82efc265c122fe1608193034cf9f1",
  },
  {
    id: 1787138545,
    name: "sha256:c1d9fc36d518683b46bd8cbfe2a5572cfb926be2dc87897cba9ae38b69e3b35f",
  },
  {
    id: 1787137896,
    name: "sha256:66f15d420a7f9b5efb7ee8e957e5695991e7d913eaa78e49e9d2315fb1a8bf5a",
  },
  {
    id: 1787137831,
    name: "sha256:a8fbe0ba677050d9c4b33969e1b873c4322ab910b3c32d88effbd9cfa2f10841",
  },
  {
    id: 1787137727,
    name: "sha256:cd99c5c1d4a0de26fd5bc63c58c19db063891dde4281b9b763089663c1aac9e1",
  },
  {
    id: 1787137644,
    name: "sha256:b6cc450454e216265603ebf472de99f73e7bf3abdd55148c6f1064c50c0bee90",
  },
  {
    id: 1787137572,
    name: "sha256:d25339e2f6f45b4f3fe839fc0c85d2c3a72d49d2dc65a12c6ce90b7e2eab6f9f",
  },
  {
    id: 1778909946,
    name: "sha256:ff87d67d24c8a2adee6a3972547228a48a1ce1ac1306b2dcc93d8dfc3e5c027f",
  },
  {
    id: 1778909862,
    name: "sha256:1e7c7adf61643a3b12b729066c1d6ce65b527bfd1458b27abeac82ac6dd98318",
  },
  {
    id: 1778909184,
    name: "sha256:18a85616299d2025bde93febf8bb80b913eb4ec385485c2b5267aa52de30b018",
  },
  {
    id: 1778909126,
    name: "sha256:5406310a9e68f15a4a8d532e07fd96b6103c2a03c5ed91adeed576ba08698597",
  },
  {
    id: 1778909075,
    name: "sha256:750d147b56a61d67d227c74ef798bb7e040642da709502a45f35130de6329fd8",
  },
  {
    id: 1778909020,
    name: "sha256:c34a6bd58612c42453471b656b0e25317bf69e658ae0cd4519ecc4825d734b66",
  },
  {
    id: 1778908947,
    name: "sha256:0edee965978a30945ec54b3b1907e780069b9ee1f57f79082e602d7a88b1b17c",
  },
  {
    id: 1757011810,
    name: "sha256:86efa1b04555145557bc2ef65ad8fc6fc7428dfdafda97a492d773bf885450b8",
  },
  {
    id: 1757011776,
    name: "sha256:03195fd78a409b4b74a9d9232f8afe1da51c09c3142608d090a0e6b6f8e31d3e",
  },
  {
    id: 1757011484,
    name: "sha256:f01cc2dbea94b5a9a60c49943b6c1d24f33bd7c60214b8b2251d40a46bd3ba91",
  },
  {
    id: 1757011458,
    name: "sha256:0152261c9e25b327ec72edde9c592cff79dca5b364ee6525f3a90426aab34625",
  },
  {
    id: 1757011436,
    name: "sha256:b499e1498cfa6708f84f5bc77a3aff646ff9baed2df0e54c4bda94b25a059ec9",
  },
  {
    id: 1757011402,
    name: "sha256:e6394096eeaa290330b74fdb215ba4a71e45617a8d4ad7014abc08ee1e1957f5",
  },
  {
    id: 1757011375,
    name: "sha256:e04624104d1288c550e490151391578e43414334b7c050000867edbe1a423d19",
  },
];
const repo = "laity-cqf/headplane-zh-cn";
const digest = "sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533";
async function api(endpoint, method = "GET") {
  const r = await fetch("https://api.github.com/" + endpoint, {
    method,
    headers: {
      Authorization: "Bearer " + process.env.GH_TOKEN,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(30000),
  });
  if (method === "DELETE" && r.status === 404) return null;
  assert(
    r.ok,
    method +
      " " +
      endpoint +
      " returned " +
      r.status +
      ": " +
      (await (r.ok ? Promise.resolve("") : r.text())),
  );
  return r.status === 204 ? null : r.json();
}
async function main() {
  assert.equal(process.env.GITHUB_REPOSITORY, repo);
  assert.equal(process.env.GITHUB_REF, "refs/heads/main");
  const latest = await api("repos/" + repo + "/releases/latest");
  assert.equal(latest.tag_name, "v0.8.4-zh");
  const basic = Buffer.from(process.env.GITHUB_ACTOR + ":" + process.env.GH_TOKEN).toString(
    "base64",
  );
  const auth = await fetch(
    "https://ghcr.io/token?service=ghcr.io&scope=" +
      encodeURIComponent("repository:" + repo + ":pull,push"),
    { headers: { Authorization: "Basic " + basic }, signal: AbortSignal.timeout(30000) },
  );
  assert(auth.ok, "Registry auth " + auth.status);
  const { token } = await auth.json();
  const headers = {
    Authorization: "Bearer " + token,
    Accept:
      "application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json",
  };
  const endpoint = "https://ghcr.io/v2/" + repo + "/manifests/";
  const original = await fetch(endpoint + "v0.8.4", {
    headers,
    signal: AbortSignal.timeout(30000),
  });
  assert(original.ok, "Cannot read v0.8.4");
  const bytes = Buffer.from(await original.arrayBuffer());
  assert.equal("sha256:" + createHash("sha256").update(bytes).digest("hex"), digest);
  const index = JSON.parse(bytes);
  for (const arch of ["amd64", "arm64"])
    assert(
      index.manifests.some((m) => m.platform?.os === "linux" && m.platform.architecture === arch),
    );
  for (const tag of ["latest", "0.8"]) {
    const r = await fetch(endpoint + tag, {
      method: "PUT",
      headers: { ...headers, "Content-Type": original.headers.get("content-type") },
      body: bytes,
      signal: AbortSignal.timeout(30000),
    });
    assert(r.ok, "Cannot move " + tag + ": " + r.status);
    console.log(tag + " restored to " + digest);
  }
  const versions = await api(
    "users/laity-cqf/packages/container/headplane-zh-cn/versions?per_page=100",
  );
  for (const item of expected) {
    const current = versions.find((v) => v.id === item.id);
    if (!current) continue;
    assert.equal(current.name, item.name);
    assert(
      !current.metadata.container.tags.some((t) =>
        ["v0.8.4", "v0.8.3", "v0.8.2", "latest", "0.8"].includes(t),
      ),
      "Protected tag on " + item.id,
    );
    await api("users/laity-cqf/packages/container/headplane-zh-cn/versions/" + item.id, "DELETE");
    console.log("Deleted " + item.id + " " + item.name);
  }
  const remaining = await api(
    "users/laity-cqf/packages/container/headplane-zh-cn/versions?per_page=100",
  );
  assert(
    !remaining.some((v) => expected.some((x) => x.id === v.id)),
    "Later package versions remain",
  );
  const publicAuth = await fetch(
    "https://ghcr.io/token?service=ghcr.io&scope=" +
      encodeURIComponent("repository:" + repo + ":pull"),
  );
  assert(publicAuth.ok);
  const publicToken = (await publicAuth.json()).token;
  const publicHeaders = { ...headers, Authorization: "Bearer " + publicToken };
  for (const tag of ["v0.8.4", "latest", "0.8"]) {
    const r = await fetch(endpoint + tag, {
      headers: publicHeaders,
      signal: AbortSignal.timeout(30000),
    });
    assert(r.ok, tag + " anonymous pull failed");
    assert.equal(r.headers.get("docker-content-digest"), digest);
  }
  for (const n of [5, 6, 7, 8, 9]) {
    const r = await fetch(endpoint + "v0.8." + n, {
      headers: publicHeaders,
      signal: AbortSignal.timeout(30000),
    });
    assert.equal(r.status, 404, "Withdrawn image remains: v0.8." + n);
  }
  console.log("Rollback cleanup verified; original v0.8.4 bytes retained.");
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
