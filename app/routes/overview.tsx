import {
  ArrowRight,
  CircleAlert,
  KeyRound,
  MonitorSmartphone,
  Route as RouteIcon,
  Users,
} from "lucide-react";
import { data } from "react-router";

import Link from "~/components/link";
import PageHeader from "~/components/page-header";
import { getLocale } from "~/i18n/locale.server";
import { createTranslator } from "~/i18n/messages";
import { useI18n } from "~/i18n/provider";
import {
  authContext,
  headscaleContext,
  headscaleLiveStoreContext,
  requestApiContext,
} from "~/server/context";
import { nodesResource, usersResource } from "~/server/headscale/live-store";
import { Capabilities } from "~/server/web/roles";
import { groupSubnetRoutes } from "~/utils/subnet-routes";

import type { Route } from "./+types/overview";

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const principal = await auth.require(request);
  if (!auth.can(principal, Capabilities.ui_access)) {
    const t = createTranslator(await getLocale(request));
    throw data(t("action.forbidden"), { status: 403 });
  }
  const { api } = await context.get(requestApiContext)(request);
  const store = context.get(headscaleLiveStoreContext);
  const canMachines = auth.can(principal, Capabilities.read_machines);
  const canUsers = auth.can(principal, Capabilities.read_users);
  const canKeys = auth.can(principal, Capabilities.generate_authkeys);
  const nodesRequest = canMachines ? store.get(nodesResource, api) : null;
  const usersRequest =
    canUsers || (canKeys && !api.preAuthKeys.listAll) ? store.get(usersResource, api) : null;
  const keysRequest = canKeys ? listKeys() : null;

  async function listKeys() {
    if (api.preAuthKeys.listAll) return api.preAuthKeys.listAll();
    const users = await usersRequest;
    const keys = await Promise.all(
      (users?.data ?? []).map((user) => api.preAuthKeys.listForUser(user.id)),
    );
    return keys.flat();
  }

  const [nodes, users, keys, health] = await Promise.allSettled([
    nodesRequest,
    usersRequest,
    keysRequest,
    context.get(headscaleContext).health(),
  ]);
  const now = Date.now();
  const machines = nodes.status === "fulfilled" && nodes.value ? nodes.value.data : null;

  return {
    healthy: health.status === "fulfilled" && health.value,
    machines: machines && {
      online: machines.filter((node) => node.online).length,
      offlineWeek: machines.filter(
        (node) =>
          !node.online &&
          Date.parse(node.lastSeen) > 0 &&
          Date.parse(node.lastSeen) < now - SEVEN_DAYS,
      ).length,
      total: machines.length,
      approvedRoutes: groupSubnetRoutes(machines).filter((group) =>
        group.routers.some((router) => router.approved),
      ).length,
    },
    users: canUsers && users.status === "fulfilled" ? (users.value?.data.length ?? null) : null,
    expiringKeys:
      keys.status === "fulfilled"
        ? (keys.value?.filter((key) => {
            const expiry = Date.parse(key.expiration);
            return (!key.used || key.reusable) && expiry > now && expiry - now <= SEVEN_DAYS;
          }).length ?? null)
        : null,
    canView: {
      machines: canMachines,
      users: canUsers,
      policy: auth.can(principal, Capabilities.read_policy),
      settings: auth.can(principal, Capabilities.read_feature),
    },
  };
}

function StatCard({
  label,
  value,
  tone,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  tone?: "ok" | "warn";
  icon: typeof Users;
}) {
  return (
    <div className="bg-surface border-line shadow-card relative overflow-hidden rounded-lg border p-4">
      <div
        className={
          tone === "ok"
            ? "bg-ok absolute inset-x-0 top-0 h-[3px]"
            : tone === "warn"
              ? "bg-warn absolute inset-x-0 top-0 h-[3px]"
              : "bg-line-strong absolute inset-x-0 top-0 h-[3px]"
        }
      />
      <div className="text-muted flex items-center justify-between text-xs font-medium">
        <span>{label}</span>
        <Icon className="size-4 opacity-60" />
      </div>
      <div
        className={
          tone === "ok"
            ? "text-ok mt-2 text-2xl font-semibold tracking-tight"
            : tone === "warn"
              ? "text-warn mt-2 text-2xl font-semibold tracking-tight"
              : "mt-2 text-2xl font-semibold tracking-tight"
        }
      >
        {value}
      </div>
    </div>
  );
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { t } = useI18n();
  const { healthy, machines, users, expiringKeys, canView } = loaderData;
  const partial = machines === null || users === null || expiringKeys === null;
  const attention: { text: string; to: string }[] = [];
  if (expiringKeys !== null && expiringKeys > 0) {
    attention.push({
      text: t("overview.keysExpiring", { count: expiringKeys }),
      to: "/settings/auth-keys",
    });
  }
  if (machines !== null && machines.offlineWeek > 0) {
    attention.push({
      text: t("overview.devicesOffline", { count: machines.offlineWeek }),
      to: "/machines",
    });
  }

  return (
    <div>
      <PageHeader description={t("overview.description")} title={t("overview.title")} />
      <div className="bg-subtle mb-4 flex flex-wrap items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs">
        <span className={healthy ? "bg-ok size-2 rounded-full" : "bg-bad size-2 rounded-full"} />
        <span className={healthy ? "text-ok" : "text-bad"}>
          {healthy ? t("overview.healthy") : t("error.connectionTitle")}
        </span>
        {machines ? (
          <span className="text-muted">
            · {t("overview.nodesOnline", { online: machines.online, total: machines.total })}
          </span>
        ) : null}
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={MonitorSmartphone}
          label={t("overview.online")}
          tone="ok"
          value={machines ? `${machines.online} / ${machines.total}` : "—"}
        />
        <StatCard icon={Users} label={t("overview.users")} value={users ?? "—"} />
        <StatCard
          icon={RouteIcon}
          label={t("overview.routes")}
          value={machines ? machines.approvedRoutes : "—"}
        />
        <StatCard
          icon={KeyRound}
          label={t("overview.expiringKeys")}
          tone={expiringKeys ? "warn" : undefined}
          value={expiringKeys ?? "—"}
        />
      </div>

      <div className="mb-4 grid gap-3 md:grid-cols-2">
        <div className="bg-surface border-line shadow-card rounded-lg border p-4">
          <h2 className="text-sm font-semibold">{t("overview.online")}</h2>
          {machines ? (
            <div className="mt-3 flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-muted w-12">{t("machines.online")}</span>
                <span className="bg-subtle h-2 flex-1 overflow-hidden rounded-full">
                  <span
                    className="bg-ok block h-full"
                    style={{
                      width: `${machines.total ? Math.round((machines.online / machines.total) * 100) : 0}%`,
                    }}
                  />
                </span>
                <span className="tabular-nums">{machines.online}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-muted w-12">{t("machines.offline")}</span>
                <span className="bg-subtle h-2 flex-1 overflow-hidden rounded-full">
                  <span
                    className="bg-warn block h-full"
                    style={{
                      width: `${machines.total ? Math.round(((machines.total - machines.online) / machines.total) * 100) : 0}%`,
                    }}
                  />
                </span>
                <span className="tabular-nums">{machines.total - machines.online}</span>
              </div>
            </div>
          ) : (
            <p className="text-muted mt-3 text-xs">{t("overview.partial")}</p>
          )}
        </div>
        <div className="bg-surface border-line shadow-card rounded-lg border p-4">
          <h2 className="text-sm font-semibold">{t("overview.attention")}</h2>
          {attention.length === 0 ? (
            <p className="text-muted mt-3 text-xs">
              {t(partial ? "overview.partial" : "overview.clear")}
            </p>
          ) : (
            <div className="mt-2 flex flex-col">
              {attention.map((item) => (
                <Link
                  className="border-line flex items-center gap-2 border-b py-2 text-xs last:border-b-0"
                  key={item.text}
                  to={item.to}
                >
                  <CircleAlert className="text-warn size-3.5 shrink-0" />
                  <span>{item.text}</span>
                  <span className="text-accent ml-auto inline-flex items-center gap-1">
                    {t("overview.view")}
                    <ArrowRight className="size-3" />
                  </span>
                </Link>
              ))}
            </div>
          )}
          {partial && attention.length > 0 ? (
            <p className="text-muted mt-2 text-[11px]">{t("overview.partial")}</p>
          ) : null}
        </div>
      </div>

      <h2 className="text-faint mb-2 text-xs font-semibold tracking-wider uppercase">
        {t("overview.quickLinks")}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          canView.machines ? { to: "/machines", label: t("nav.machines") } : null,
          canView.users ? { to: "/users", label: t("nav.users") } : null,
          canView.policy ? { to: "/acls", label: t("nav.policy") } : null,
          canView.settings ? { to: "/settings", label: t("nav.settings") } : null,
        ]
          .filter((link): link is { to: string; label: string } => link !== null)
          .map((link) => (
            <Link
              className="bg-surface border-line shadow-card hover:border-accent rounded-lg border p-3.5 text-sm font-medium transition-colors"
              key={link.to}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
      </div>
    </div>
  );
}
