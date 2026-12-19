import { parse } from "jsonc-parser";
import { describe, expect, test } from "vitest";

import { scanHuJson } from "~/utils/node-info";
import { formatPolicySource } from "~/utils/policy-source";

describe("HuJSON source formatting", () => {
  test("preserves comments, unknown fields, strings and trailing commas", () => {
    const raw =
      '{// keep this comment\n"grants":[{"src":["*"],"dst":["*"],"app":{"example.net/cap":{"text":",}","url":"https://example.net/a//b"}},},],"unknown":{"value":1,},}';
    const result = formatPolicySource(raw);
    expect(result.ok).toBe(true);
    if (!result.ok) throw Error(result.error);
    expect(result.value).toContain("// keep this comment");
    expect(parse(result.value)).toEqual(parse(raw));
    expect(JSON.parse(scanHuJson(result.value).stripped)).toEqual(parse(raw));
    expect(result.value).toContain('",}"');
    expect(formatPolicySource(result.value)).toEqual(result);
  });
  test.each(['{"broken":}', '{"broken": tru}', "[1,2]", "null", ""])(
    "rejects invalid/non-object policy without producing replacement text: %s",
    (raw) => {
      expect(formatPolicySource(raw)).toMatchObject({ ok: false });
    },
  );
  test("localizes syntax diagnostics", () => {
    const result = formatPolicySource('{"broken":}', "zh-CN");
    expect(result).toMatchObject({ ok: false, error: expect.stringContaining("语法错误") });
  });
});
