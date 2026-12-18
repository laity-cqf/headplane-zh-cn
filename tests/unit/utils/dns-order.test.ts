import { expect, test } from "vitest";

import { moveDnsEntry } from "~/utils/dns-order";
test("moving a DNS server changes its persisted priority without changing other entries or the original list", () => {
  const current = ["1.1.1.1", "8.8.8.8", "9.9.9.9"];
  expect(moveDnsEntry(current, "8.8.8.8", "up")).toEqual(["8.8.8.8", "1.1.1.1", "9.9.9.9"]);
  expect(current).toEqual(["1.1.1.1", "8.8.8.8", "9.9.9.9"]);
  expect(moveDnsEntry(current, "1.1.1.1", "down")).toEqual(["8.8.8.8", "1.1.1.1", "9.9.9.9"]);
});
test("stale entries, boundary moves and untrusted directions are rejected", () => {
  expect(moveDnsEntry(["a", "b"], "missing", "up")).toBeNull();
  expect(moveDnsEntry(["a", "b"], "a", "up")).toBeNull();
  expect(moveDnsEntry(["a", "b"], "b", "down")).toBeNull();
  expect(moveDnsEntry(["a", "b"], "a", "__proto__")).toBeNull();
  expect(moveDnsEntry(["a", "b"], null, "down")).toBeNull();
});
