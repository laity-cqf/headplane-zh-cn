import { Plus, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useFetcher, useRevalidator } from "react-router";

import Button from "~/components/button";
import Callout from "~/components/callout";
import Link from "~/components/link";
import PageHeader from "~/components/page-header";
import { useI18n } from "~/i18n/provider";
import { authContext, headscaleLiveStoreContext, requestApiContext } from "~/server/context";
import { usersResource } from "~/server/headscale/live-store";
import { requireCapability } from "~/server/web/require-capability";
import { Capabilities } from "~/server/web/roles";
import { parsePolicy, policySources } from "~/utils/acl-policy";
import cn from "~/utils/cn";
import type { ActionResult } from "~/utils/form";
import { groupSubnetRoutes, type SubnetRouteGroup } from "~/utils/subnet-routes";
import { toastClientAction } from "~/utils/toast";

import type { Route } from "./+types/subnet-routes";
import { RowActions } from "./acls/components/editor-section";
import AutoApproverDialog, { type ApproverTarget } from "./acls/dialogs/auto-approver";
import { policyRevision } from "./acls/policy-write.server";
import { subnetAction } from "./acls/subnet-action.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const getRequestApi = context.get(requestApiContext);
  const headscaleLiveStore = context.get(headscaleLiveStoreContext);

  const principal = await requireCapability(auth, request, Capabilities.read_machines);
  const { api } = await getRequestApi(request);

  const canReadPolicy = auth.can(principal, Capabilities.read_policy);
  const canWrite = canReadPolicy && auth.can(principal, Capabilities.write_policy);
  const [nodesResult, policyResult, usersResult] = await Promise.allSettled([
    api.nodes.list(),
    canReadPolicy ? api.policy.get() : null,
    canWrite && auth.can(principal, Capabilities.read_users)
      ? headscaleLiveStore.get(usersResource, api)
      : null,
  ]);

  let routes: SubnetRouteGroup[] = [];
  let routesLoaded = false;
  if (nodesResult.status === "fulfilled") {
    routes = groupSubnetRoutes(nodesResult.value);
    routesLoaded = true;
  }

  let revision: string | undefined;
  let parsedOk = false;
  let approvers: { route: string; users: string[] }[] = [];
  let exitNodeApprovers: string[] = [];
  let suggestions: string[] = [];
  if (policyResult.status === "fulfilled" && policyResult.value) {
    const { policy, updatedAt } = policyResult.value;
    const parsed = parsePolicy(policy);
    if (parsed.ok) {
      parsedOk = true;
      approvers = Object.entries(parsed.policy.autoApprovers.routes)
        .map(([route, users]) => ({ route, users }))
        .sort((a, b) => a.route.localeCompare(b.route));
      exitNodeApprovers = parsed.policy.autoApprovers.exitNode;
      if (canWrite && updatedAt !== null) {
        revision = policyRevision(policy);
        const userNames =
          usersResult.status === "fulfilled" && usersResult.value
            ? usersResult.value.data.map((user) => user.name)
            : [];
        suggestions = policySources(parsed.policy, userNames).filter(
          (source) =>
            source !== "*" && !source.startsWith("autogroup:") && !(source in parsed.policy.hosts),
        );
      }
    }
  }

  return {
    routes,
    routesLoaded,
    approvers,
    exitNodeApprovers,
    suggestions,
    revision,
    canReadPolicy,
    policyLoaded: parsedOk,
    canEditPolicy: revision !== undefined,
  };
}

export const action = subnetAction;
export const clientAction = toastClientAction;

function Chip({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone?: "ok" | "info" | "warn" | "mut";
}) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-2 py-0.5 text-[10.5px] leading-normal font-semibold",
        tone === "ok" && "bg-ok-subtle text-ok",
        tone === "info" && "bg-accent-subtle text-accent",
        tone === "warn" && "bg-warn-subtle text-warn",
        tone === "mut" && "bg-subtle text-muted",
      )}
    >
      {children}
    </span>
  );
}

export default function SubnetRoutesPage({ loaderData }: Route.ComponentProps) {
  const { t } = useI18n();
  const revalidator = useRevalidator();
  const fetcher = useFetcher<ActionResult>();
  const [editing, setEditing] = useState<{ target?: ApproverTarget; revision: string } | null>(
    null,
  );
  const {
    routes,
    routesLoaded,
    approvers,
    exitNodeApprovers,
    suggestions,
    revision,
    canEditPolicy,
    canReadPolicy,
    policyLoaded,
  } = loaderData;
  const busy = fetcher.state !== "idle";
  const hasFailover = routes.some((group) => group.candidates >= 2);

  function openEditor(target?: ApproverTarget) {
    if (revision) setEditing({ target, revision });
  }

  function submitApprovers(target: ApproverTarget, users: string[], operation: "save" | "delete") {
    const previous = operation === "delete" ? target : editing?.target;
    const form = new FormData();
    form.set("intent", "approvers");
    form.set("operation", operation);
    form.set("revision", editing?.revision ?? revision ?? "");
    form.set("target", target ?? "exit");
    if (previous !== undefined) form.set("previous", previous ?? "exit");
    for (const user of users) form.append("approvers", user);
    fetcher.submit(form, { method: "POST" });
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title={t("nav.subnetRoutes")}
        description={t("subnetRoutes.subtitle")}
        actions={
          <Button
            type="button"
            disabled={revalidator.state !== "idle"}
            onClick={() => revalidator.revalidate()}
          >
            <RefreshCw aria-hidden className="size-3.5" />
            {t("subnetRoutes.refresh")}
          </Button>
        }
      />

      <div className="bg-surface border-line mb-3.5 rounded-xl border p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold">{t("subnetRoutes.failover")}</h2>
          {routesLoaded && (
            <Chip tone={hasFailover ? "ok" : "mut"}>
              {t(hasFailover ? "subnetRoutes.enabled" : "subnetRoutes.noFailover")}
            </Chip>
          )}
        </div>
        <p className="text-muted mt-1.5 text-xs leading-relaxed">
          {t("subnetRoutes.failoverDesc")}
        </p>
      </div>

      {canReadPolicy && (
        <section className="bg-surface border-line mb-3.5 overflow-x-auto rounded-xl border shadow-sm">
          <div className="border-line flex items-center gap-2 border-b px-4 py-3">
            <h2 className="font-semibold">{t("subnetRoutes.autoApprovers")}</h2>
            <span className="text-muted text-xs">{t("subnetRoutes.autoApproversDesc")}</span>
            {canEditPolicy ? (
              <Button
                className="ml-auto"
                disabled={busy}
                onClick={() => openEditor()}
                size="sm"
                type="button"
              >
                <Plus aria-hidden className="size-3.5" />
                {t("subnetRoutes.add")}
              </Button>
            ) : null}
          </div>
          {fetcher.data?.ok === false ? (
            <Callout className="m-3" variant="error">
              {fetcher.data.errors.form ?? t("subnetRoutes.editUnsafe")}
            </Callout>
          ) : null}
          {!policyLoaded ? (
            <Callout className="m-3" variant="warning">
              {t("subnetRoutes.unavailable")}
            </Callout>
          ) : approvers.length === 0 && exitNodeApprovers.length === 0 ? (
            <p className="text-muted px-4 py-5 text-center text-sm">—</p>
          ) : (
            <table className="w-full text-xs">
              <thead>
                <tr className="text-muted bg-subtle border-line border-b text-[11px] uppercase">
                  <th className="px-4 py-2.5 text-left font-semibold">
                    {t("subnetRoutes.userOrGroup")}
                  </th>
                  <th className="px-4 py-2.5 text-left font-semibold">
                    {t("subnetRoutes.autoApprovedRoutes")}
                  </th>
                  <th className="w-24 px-4 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {approvers.map((entry) => (
                  <tr className="border-line border-b last:border-0" key={entry.route}>
                    <td className="px-4 py-2.5 font-mono">{entry.users.join(", ")}</td>
                    <td className="px-4 py-2.5 font-mono">{entry.route}</td>
                    <td className="px-4 py-2.5">
                      <RowActions
                        isDisabled={!canEditPolicy || busy}
                        onDelete={() => submitApprovers(entry.route, [], "delete")}
                        onEdit={() => openEditor(entry.route)}
                      />
                    </td>
                  </tr>
                ))}
                {exitNodeApprovers.length > 0 && (
                  <tr>
                    <td className="px-4 py-2.5 font-mono">{exitNodeApprovers.join(", ")}</td>
                    <td className="px-4 py-2.5 font-mono">0.0.0.0/0, ::/0</td>
                    <td className="px-4 py-2.5">
                      <RowActions
                        isDisabled={!canEditPolicy || busy}
                        onDelete={() => submitApprovers(null, [], "delete")}
                        onEdit={() => openEditor(null)}
                      />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </section>
      )}

      {editing !== null && canEditPolicy ? (
        <AutoApproverDialog
          approvers={
            editing.target === null
              ? exitNodeApprovers
              : editing.target !== undefined
                ? (approvers.find((entry) => entry.route === editing.target)?.users ?? [])
                : undefined
          }
          existingRoutes={approvers.map((entry) => entry.route)}
          exitNodeApprovers={exitNodeApprovers}
          isOpen
          onSave={(target, users) => submitApprovers(target, users, "save")}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          suggestions={suggestions}
          target={editing.target}
        />
      ) : null}

      {!routesLoaded ? (
        <p className="text-muted py-6 text-center text-sm">{t("acls.routesRetry")}</p>
      ) : routes.length === 0 ? (
        <p className="text-muted py-6 text-center text-sm">{t("acls.noSubnetRoutes")}</p>
      ) : (
        <div className="flex flex-col gap-3.5">
          {routes.map((group) => (
            <section
              className="bg-surface border-line overflow-x-auto rounded-xl border shadow-sm"
              key={group.prefix}
            >
              <div className="border-line flex items-center gap-2 border-b px-4 py-3">
                <h3 className="font-mono font-semibold break-all">{group.prefix}</h3>
                <Chip tone="mut">{t("acls.routeCandidates", { count: group.candidates })}</Chip>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-muted bg-subtle text-[11px] uppercase">
                    <th className="px-4 py-2.5 text-left font-semibold">
                      {t("subnetRoutes.gateway")}
                    </th>
                    <th className="px-4 py-2.5 text-left font-semibold">
                      {t("subnetRoutes.status")}
                    </th>
                    <th className="px-4 py-2.5 text-left font-semibold">
                      {t("subnetRoutes.advertised")}
                    </th>
                    <th className="px-4 py-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {group.routers.map((router) => (
                    <tr className="border-line border-t" key={router.id}>
                      <td className="px-4 py-2.5">
                        <span
                          className={cn(
                            "mr-2 inline-block size-2 rounded-full",
                            router.online ? "bg-ok" : "bg-warn",
                          )}
                        />
                        <Link
                          className="text-fg font-medium no-underline hover:underline"
                          to={`/machines/${encodeURIComponent(router.id)}`}
                        >
                          {router.name}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Chip tone={router.online ? "ok" : "warn"}>
                            {t(router.online ? "subnetRoutes.online" : "subnetRoutes.offline")}
                          </Chip>
                          {router.primary && <Chip tone="ok">{t("subnetRoutes.primary")}</Chip>}
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Chip tone={router.approved ? "info" : "mut"}>
                            {t(
                              router.approved ? "subnetRoutes.approved" : "subnetRoutes.unapproved",
                            )}
                          </Chip>
                          {!router.advertised && (
                            <Chip tone="mut">{t("acls.routeNotAdvertised")}</Chip>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <Link
                          className="text-accent text-xs no-underline"
                          to={`/machines/${encodeURIComponent(router.id)}`}
                        >
                          {t("subnetRoutes.manageGateway")}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      )}

      <p className="text-faint mt-4 text-[11px] leading-relaxed">{t("subnetRoutes.note")}</p>
    </div>
  );
}
