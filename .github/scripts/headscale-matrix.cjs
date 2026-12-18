const VERSION = /^\d+\.\d+\.\d+$/;

function readHeadscaleVersions(source, exportName) {
  if (!/^(HEADSCALE_VERSIONS|HS_VERSIONS)$/.test(exportName)) {
    throw new Error("Unsupported Headscale version export");
  }

  const declaration = source.match(
    new RegExp(`export const ${exportName} = (\\[[\\s\\S]*?\\]) as const;`),
  );
  if (!declaration) {
    throw new Error("Cannot read canonical Headscale version matrix; update the harness adapter");
  }

  const json = declaration[1].replace(/,\s*\]/g, "]");
  let versions;
  try {
    versions = JSON.parse(json);
  } catch {
    throw new Error("Canonical Headscale versions must be a JSON-compatible string array");
  }

  if (
    !Array.isArray(versions) ||
    versions.length === 0 ||
    !versions.every((v) => VERSION.test(v))
  ) {
    throw new Error("Invalid Headscale versions");
  }

  return versions;
}

module.exports = { readHeadscaleVersions };
