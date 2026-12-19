import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createMemoryRouter, RouterProvider, RouterContextProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { parse } from "yaml";

import { LocaleProvider } from "~/i18n/provider";
import Header from "~/layout/header";
import { dnsAction } from "~/routes/dns/dns-actions";
import { loader as dnsLoader } from "~/routes/dns/overview";
import { loader as agentLoader, action as agentAction } from "~/routes/settings/agent";
import { loader as settingsLoader } from "~/routes/settings/overview";
import {
  agentsContext,
  authContext,
  headscaleConfigContext,
  headscaleContext,
  integrationContext,
} from "~/server/context";
import { loadHeadscaleConfig } from "~/server/headscale/config-loader";

import { createTestAuth } from "../auth/create-auth";

const original =
  "server_url: http://localhost:8080\nfuture_setting: keep-me\ndns:\n  base_domain: example.net\n  nameservers:\n    global: [1.1.1.1, 8.8.8.8]\n    split:\n      example.org: [9.9.9.9, 8.8.4.4]\n  override_local_dns: true\n  search_domains: [one.example.org, two.example.org, three.example.org]\n";

describe("feature availability and persisted DNS changes", () => {
  let dir: string;
  let file: string;
  let context: RouterContextProvider;
  let auth: ReturnType<typeof createTestAuth>["auth"];
  let db: ReturnType<typeof createTestAuth>["db"];
  let ownerCookie: string;
  let memberCookie: string;
  const restart = vi.fn();
  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), "headplane-features-"));
    file = join(dir, "headscale.yaml");
    await writeFile(file, original);
    ({ auth, db } = createTestAuth());
    const owner = await auth.findOrCreateUser("owner");
    const member = await auth.findOrCreateUser("member");
    ownerCookie = (await auth.createOidcSession(owner, { name: "Owner" })).split(";")[0];
    memberCookie = (await auth.createOidcSession(member, { name: "Member" })).split(";")[0];
    context = new RouterContextProvider();
    context.set(authContext, auth);
    context.set(headscaleConfigContext, await loadHeadscaleConfig(file));
    context.set(headscaleContext, {} as never); // No API is called by these local configuration tests.
    context.set(integrationContext, { onConfigChange: restart } as never);
    context.set(agentsContext, { state: "disabled", reason: "not configured" });
    restart.mockReset();
  });
  afterEach(async () => {
    auth.stop();
    db.$client.close();
    await rm(dir, { recursive: true, force: true });
  });
  function args(fields?: Record<string, string>, member = false) {
    return {
      context,
      params: {},
      request: new Request("http://headplane.test/admin/dns", {
        method: fields ? "POST" : "GET",
        headers: { Cookie: member ? memberCookie : ownerCookie, "Accept-Language": "en" },
        ...(fields ? { body: new URLSearchParams(fields) } : {}),
      }),
    } as never;
  }
  test("missing YAML has a setup state and does not block independent Settings features", async () => {
    context.set(headscaleConfigContext, await loadHeadscaleConfig());
    expect(await dnsLoader(args())).toEqual({ available: false });
    expect(await settingsLoader(args())).toMatchObject({ readable: false, canConfigure: true });
    expect(await agentLoader(args())).toMatchObject({ enabled: false });
    await expect(dnsLoader(args(undefined, true))).rejects.toThrow();
    await expect(agentLoader(args(undefined, true))).rejects.toMatchObject({
      init: { status: 403 },
    });
    await expect(agentAction(args({}, true))).rejects.toMatchObject({ init: { status: 403 } });
  });
  test.each(["global", "example.org"])(
    "persists nameserver order for %s and preserves unknown settings",
    async (split) => {
      const config = context.get(headscaleConfigContext).getDNSConfig();
      const servers = split === "global" ? config.nameservers : config.splitDns[split];
      await dnsAction(
        args({
          action_id: "reorder_ns",
          split_name: split,
          item: servers[1],
          direction: "up",
          baseline: JSON.stringify(servers),
        }),
      );
      const saved = parse(await readFile(file, "utf8"));
      expect(
        split === "global" ? saved.dns.nameservers.global : saved.dns.nameservers.split[split],
      ).toEqual([...servers].reverse());
      expect(saved.future_setting).toBe("keep-me");
      expect(restart).toHaveBeenCalledTimes(1);
      expect(saved.dns.search_domains).toEqual([
        "one.example.org",
        "two.example.org",
        "three.example.org",
      ]);
    },
  );
  test("persists search order and rejects a stale simultaneous submission", async () => {
    const domains = context.get(headscaleConfigContext).getDNSConfig().searchDomains;
    const fields = {
      action_id: "reorder_domain",
      item: domains[1],
      direction: "up",
      baseline: JSON.stringify(domains),
    };
    const results = await Promise.all([dnsAction(args(fields)), dnsAction(args(fields))]);
    expect(results[0]).toHaveProperty("message");
    expect(results[1]).toMatchObject({ init: { status: 409 } });
    expect(parse(await readFile(file, "utf8")).dns.search_domains).toEqual([
      domains[1],
      domains[0],
      domains[2],
    ]);
    expect(restart).toHaveBeenCalledTimes(1);
  });
  test.each([
    { item: "missing", direction: "up" },
    { item: "one.example.org", direction: "up" },
    { item: "three.example.org", direction: "down" },
    { item: "one.example.org", direction: "sideways" },
  ])("rejects invalid reorder without writing: %j", async (fields) => {
    const result = await dnsAction(
      args({
        action_id: "reorder_domain",
        baseline: JSON.stringify(context.get(headscaleConfigContext).getDNSConfig().searchDomains),
        ...fields,
      }),
    );
    expect(result).toMatchObject({ init: { status: 400 } });
    expect(await readFile(file, "utf8")).toBe(original);
    expect(restart).not.toHaveBeenCalled();
  });
  test("denies a direct reorder POST by a member", async () => {
    const domains = context.get(headscaleConfigContext).getDNSConfig().searchDomains;
    expect(
      await dnsAction(
        args(
          {
            action_id: "reorder_domain",
            item: domains[1],
            direction: "up",
            baseline: JSON.stringify(domains),
          },
          true,
        ),
      ),
    ).toMatchObject({ init: { status: 403 } });
    expect(await readFile(file, "utf8")).toBe(original);
  });
  test("protects the last global nameserver while DNS override is enabled", async () => {
    await context
      .get(headscaleConfigContext)
      .patch([{ path: "dns.nameservers.global", value: ["1.1.1.1"] }]);
    expect(
      await dnsAction(args({ action_id: "remove_ns", split_name: "global", ns: "1.1.1.1" })),
    ).toMatchObject({ init: { status: 400 } });
    expect(restart).not.toHaveBeenCalled();
    await dnsAction(args({ action_id: "override_dns", override_dns: "false" }));
    await dnsAction(args({ action_id: "remove_ns", split_name: "global", ns: "1.1.1.1" }));
    expect(
      await dnsAction(args({ action_id: "override_dns", override_dns: "true" })),
    ).toMatchObject({ init: { status: 400 } });
  });
  test("edits a writable external records file while the main YAML is read-only", async () => {
    const records = join(dir, "records.json");
    await writeFile(records, "[]");
    await writeFile(file, original + "  extra_records_path: " + JSON.stringify(records) + "\n");
    const config = await loadHeadscaleConfig(file);
    context.set(headscaleConfigContext, { ...config, writable: () => false });
    const result = await dnsAction(
      args({
        action_id: "add_record",
        record_name: "hello.example.net",
        record_type: "A",
        record_value: "100.64.0.1",
      }),
    );
    expect(result).toHaveProperty("message");
    expect(JSON.parse(await readFile(records, "utf8"))).toEqual([
      { name: "hello.example.net", type: "A", value: "100.64.0.1" },
    ]);
    expect(restart).not.toHaveBeenCalled();
    expect(
      await dnsAction(args({ action_id: "toggle_magic", new_state: "disabled" })),
    ).toMatchObject({ init: { status: 403 } });
  });
});

describe("navigation", () => {
  test.each(["en", "zh-CN"] as const)(
    "shows DNS and Settings to permitted users without requiring config: %s",
    (locale) => {
      const router = createMemoryRouter(
        [
          {
            id: "root",
            path: "*",
            Component: () =>
              createElement(LocaleProvider, {
                locale,
                children: createElement(Header, {
                  user: { subject: "api_key", name: "Owner" },
                  access: {
                    ui: true,
                    machines: true,
                    users: true,
                    policy: true,
                    dns: true,
                    settings: true,
                  },
                }),
              }),
          },
        ],
        { initialEntries: ["/machines"] },
      );
      const html = renderToStaticMarkup(createElement(RouterProvider, { router }));
      expect(html).toContain('href="/dns"');
      expect(html).toContain('href="/settings"');
      router.dispose();
    },
  );
});
