const assert = require("node:assert/strict");
const { test } = require("node:test");

const { readHeadscaleVersions } = require("./headscale-matrix.cjs");

test("release smoke reads formatted TypeScript version arrays with trailing commas", () => {
  const source = `export const HS_VERSIONS = [
  "0.29.7",
  "0.29.8",
] as const;`;

  for (const exportName of ["HS_VERSIONS", "HEADSCALE_VERSIONS"]) {
    const declaration = source.replace("HS_VERSIONS", exportName);
    assert.deepEqual(readHeadscaleVersions(declaration, exportName), ["0.29.7", "0.29.8"]);
  }
});
