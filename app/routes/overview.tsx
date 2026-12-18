import { ArrowUpRight, KeyRound, MonitorSmartphone, ShieldCheck, Users } from "lucide-react";
import { Link, useRouteLoaderData } from "react-router";

import PageHeader from "~/components/page-header";
import StatCard from "~/components/stat-card";
import { useI18n } from "~/i18n/provider";
import type { loader as appLoader } from "~/layout/app";
import { authContext, headscaleLiveStoreContext, requestApiContext } from "~/server/context";
import { nodesResource, usersResource } from "~/server/headscale/live-store";
import { requireCapability } from "~/server/web/require-capability";
import { Capabilities } from "~/server/web/roles";
import { groupSubnetRoutes } from "~/utils/subnet-routes";

import type { Route } from "./+types/overview";
import { visibleAuthKeys } from "./settings/auth-keys/visible-keys.server";

const DAY = 24 * 60 * 60 * 1000;

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const getRequestApi = context.get(requestApiContext);
  const headscaleLiveStore = context.get(headscaleLiveStoreContext);

  const principal = await requireCapability(
    auth,
    request,
    Capabilities.ui_access | Capabilities.read_machines,
  );
  const { api } = await getRequestApi(request);

  const canSeeUsers = auth.can(principal, Capabilities.read_users);
  const canGenerateAny = auth.can(principal, Capabilities.generate_authkeys);
  const canSeeKeys = canGenerateAny || auth.can(principal, Capabilities.generate_own_authkeys);
  const [nodesSnap, usersSnap] = await Promise.all([
    headscaleLiveStore.get(nodesResource, api),
    canSeeUsers || canSeeKeys ? headscaleLiveStore.get(usersResource, api) : null,
  ]);
  const nodes = nodesSnap.data;
  const users = usersSnap?.data ?? [];
  const now = Date.now();

  const isExpired = (node: (typeof nodes)[number]) =>
    node.expiry !== null && new Date(node.expiry).getTime() <= now;

  const online = nodes.filter((node) => node.online && !isExpired(node)).length;
  const offline = nodes.length - online;
  const offlineLong = nodes.filter(
    (node) => !node.online && node.lastSeen && now - new Date(node.lastSeen).getTime() > 7 * DAY,
  ).length;

  let expiringSoon: number | null = null;
  if (canSeeKeys) {
    const { keys, complete } = await visibleAuthKeys(api, principal, users, canGenerateAny);
    if (complete) {
      expiringSoon = keys
        .flatMap((group) => group.preAuthKeys)
        .filter((key) => {
          if (key.used && !key.reusable) return false;
          const remaining = Date.parse(key.expiration) - now;
          return remaining > 0 && remaining <= 7 * DAY;
        }).length;
    }
  }

  const approvedRoutes = groupSubnetRoutes(nodes).filter((group) =>
    group.routers.some((router) => router.approved),
  ).length;

  return {
    online,
    offline,
    offlineLong,
    nodeTotal: nodes.length,
    userCount: canSeeUsers ? users.length : null,
    approvedRoutes,
    expiringSoon,
    canSeeKeys,
    canSeeUsers,
    canSeePolicy: auth.can(principal, Capabilities.read_policy),
  };
}

function QuickLink({
  to,
  icon: Icon,
  title,
  description,
}: {
  to: string;
  icon: typeof MonitorSmartphone;
  title: string;
  description: string;
}) {
  return (
    <Link
      className="bg-surface border-line hover:border-accent rounded-xl border p-4 shadow-sm transition-colors"
      to={to}
    >
      <div className="flex items-center gap-2 font-semibold">
        <Icon aria-hidden className="text-accent size-4" />
        {title}
        <ArrowUpRight aria-hidden className="text-faint ml-auto size-3.5" />
      </div>
      <p className="text-muted mt-1 text-[11.5px]">{description}</p>
    </Link>
  );
}

export default function OverviewPage({ loaderData }: Route.ComponentProps) {
  const { t } = useI18n();
  const healthy = useRouteLoaderData<typeof appLoader>("layout/app")?.isHealthy;
  const {
    online,
    offline,
    offlineLong,
    nodeTotal,
    userCount,
    approvedRoutes,
    expiringSoon,
    canSeeKeys,
    canSeeUsers,
    canSeePolicy,
  } = loaderData;
  const onlinePct = nodeTotal > 0 ? Math.round((online / nodeTotal) * 100) : 0;
  const offlinePct = nodeTotal ? 100 - onlinePct : 0;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title={t("nav.overview")} description={t("overview.subtitle")} />

      <div className="bg-subtle border-line mb-4 flex flex-wrap items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs">
        <span
          className={
            healthy
              ? "bg-ok inline-block size-2 rounded-full shadow-[0_0_0_3px_var(--color-ok-subtle)]"
              : "bg-warn inline-block size-2 rounded-full"
          }
        />
        <span className={healthy ? "text-ok font-medium" : "text-warn font-medium"}>
          {t(healthy ? "overview.healthy" : "error.connectionTitle")}
        </span>
        <span className="text-muted">
          · {t("overview.nodesOnline", { online, total: nodeTotal })}
        </span>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard
          label={t("overview.onlineNodes")}
          value={online}
          suffix={`/${nodeTotal}`}
          tone="ok"
        />
        {canSeeUsers && <StatCard label={t("nav.users")} value={userCount} />}
        <StatCard label={t("overview.approvedRoutes")} value={approvedRoutes} />
        {canSeeKeys && (
          <StatCard
            label={t("overview.expiringSoon")}
            value={expiringSoon ?? "—"}
            tone={expiringSoon === null || expiringSoon > 0 ? "warn" : undefined}
          />
        )}
      </div>

      <div className="mb-3.5 grid gap-3.5 md:grid-cols-2">
        <div className="bg-surface border-line rounded-xl border p-4 shadow-sm">
          <h2 className="font-semibold">{t("overview.nodeStatus")}</h2>
          <div className="mt-3 flex items-center gap-3 text-xs">
            <span className="text-muted w-12">{t("overview.online")}</span>
            <span className="bg-subtle h-2 flex-1 overflow-hidden rounded-full">
              <span className="bg-ok block h-full" style={{ width: `${onlinePct}%` }} />
            </span>
            <span>{online}</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs">
            <span className="text-muted w-12">{t("overview.offline")}</span>
            <span className="bg-subtle h-2 flex-1 overflow-hidden rounded-full">
              <span className="bg-warn block h-full" style={{ width: `${offlinePct}%` }} />
            </span>
            <span>{offline}</span>
          </div>
          <p className="text-faint mt-3 text-[11px] leading-relaxed">
            {t("overview.nodeStatusNote")}
          </p>
        </div>

        <div className="bg-surface border-line rounded-xl border p-4 shadow-sm">
          <h2 className="font-semibold">{t("overview.needsAttention")}</h2>
          <div className="mt-2.5 text-xs">
            {canSeeKeys && expiringSoon === null && (
              <p className="text-warn py-2">{t("overview.keysUnavailable")}</p>
            )}
            {expiringSoon !== null && expiringSoon > 0 && (
              <div className="border-line flex items-center gap-2 border-b py-2 first:pt-0">
                <span className="bg-warn inline-block size-2 rounded-full" />
                <span>{t("overview.keysExpiring", { count: expiringSoon })}</span>
                <Link className="text-accent ml-auto text-xs no-underline" to="/settings/auth-keys">
                  {t("overview.view")}
                </Link>
              </div>
            )}
            {offlineLong > 0 && (
              <div className="flex items-center gap-2 py-2">
                <span className="bg-warn inline-block size-2 rounded-full" />
                <span>{t("overview.devicesOffline", { count: offlineLong })}</span>
                <Link className="text-accent ml-auto text-xs no-underline" to="/machines">
                  {t("overview.view")}
                </Link>
              </div>
            )}
            {healthy && (!canSeeKeys || expiringSoon === 0) && offlineLong === 0 && (
              <p className="text-muted py-2">{t("overview.allClear")}</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <QuickLink
          to="/machines"
          icon={MonitorSmartphone}
          title={t("nav.machines")}
          description={t("overview.machinesDesc")}
        />
        {canSeeUsers && (
          <QuickLink
            to="/users"
            icon={Users}
            title={t("nav.users")}
            description={t("overview.usersDesc")}
          />
        )}
        {canSeePolicy && (
          <QuickLink
            to="/acls"
            icon={ShieldCheck}
            title={t("nav.policy")}
            description={t("overview.policyDesc")}
          />
        )}
        {canSeeKeys && (
          <QuickLink
            to="/settings/auth-keys"
            icon={KeyRound}
            title={t("nav.authKeys")}
            description={t("overview.authKeysDesc")}
          />
        )}
      </div>
    </div>
  );
}
