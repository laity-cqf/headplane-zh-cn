const { test } = require("node:test");
const assert = require("node:assert/strict");
const { deletionPlan, DIGESTS } = require("./withdraw-misnumbered-0810.cjs");
const versions = () =>
  DIGESTS.map((name, index) => ({
    id: index + 1,
    name,
    metadata: { container: { tags: index ? [] : ["v0.8.10"] } },
  }));
test("deletion is restricted to exactly the mistaken image and its four child manifests", () => {
  const items = versions();
  items.push({ id: 99, name: "sha256:preserved", metadata: { container: { tags: ["v0.8.4"] } } });
  assert.deepEqual(
    deletionPlan(items).map((item) => item.name),
    DIGESTS,
  );
});
test("refuses a manifest carrying latest, accepted or historical tags", () => {
  for (const tag of ["latest", "0.8", "v0.8.5", "v0.8.4"]) {
    const items = versions();
    items[0].metadata.container.tags.push(tag);
    assert.throws(() => deletionPlan(items), /shared/);
  }
});
test("refuses incomplete or duplicated manifest inventories", () => {
  assert.throws(() => deletionPlan(versions().slice(1)));
  const items = versions();
  items[1].name = items[0].name;
  assert.throws(() => deletionPlan(items));
});
test("refuses invalid version IDs", () => {
  const items = versions();
  items[0].id = "1";
  assert.throws(() => deletionPlan(items));
});
