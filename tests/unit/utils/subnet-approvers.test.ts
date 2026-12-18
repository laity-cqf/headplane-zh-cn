import { expect, test } from "vitest";

import { editApprovers } from "~/utils/subnet-approvers";

const prefix = "10.0.0.0/8";
const next = "192.168.0.0/16";
const raw = `{
  // preserve this ACL
  "acls": [],
  "autoApprovers": {
    "routes": {"10.0.0.0/8": ["tag:old"]},
    "exitNode": ["tag:exit"],
    "future": {"keep":true},
  },
}`;

test("changing a route edits only that entry, preserving comments and unknown policy sections", () => {
  expect(editApprovers(raw, prefix, next, ["tag:new"])).toBe(
    raw.replace(prefix, next).replace("tag:old", "tag:new"),
  );
});

test("adding a first route or deleting exit approvers leaves other rules alone", () => {
  const added = editApprovers('{"acls":[]}', undefined, prefix, ["tag:router"]);
  expect(JSON.parse(added!)).toEqual({
    acls: [],
    autoApprovers: { routes: { [prefix]: ["tag:router"] } },
  });
  const removed = editApprovers(raw, null, null, []);
  expect(removed).not.toContain("exitNode");
  expect(removed).toContain("tag:old");
  expect(removed).toContain("// preserve this ACL");
});

test("ambiguous targets and edits that would erase inline comments are rejected", () => {
  expect(editApprovers(raw, undefined, prefix, ["tag:other"])).toBeNull();
  expect(editApprovers(raw, next, next, [])).toBeNull();
  expect(
    editApprovers(raw.replace('["tag:old"]', '[/* why */"tag:old"]'), prefix, prefix, ["tag:new"]),
  ).toBeNull();
  expect(editApprovers(raw, prefix, "bad", ["tag:new"])).toBeNull();
});

test("deleting the only route keeps neighboring comments and removes its trailing comma", () => {
  const withComma =
    '{"autoApprovers":{"routes":{ /* before */ "10.0.0.0/8":["tag:router"], /* after */ }}}';
  expect(editApprovers(withComma, prefix, prefix, [])).toBe(
    '{"autoApprovers":{"routes":{ /* before */  /* after */ }}}',
  );
});
