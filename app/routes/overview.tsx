import { useRouteLoaderData } from "react-router";

import Overview from "~/components/overview";
import type { loader as appLoader } from "~/layout/app";
import {
  authContext,
  headscaleContext,
  headscaleConfigContext,
  headscaleLiveStoreContext,
  requestApiContext,
} from "~/server/context";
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
    headscaleVersion: context.get(headscaleContext).version.unknown
      ? null
      : context.get(headscaleContext).version.raw.replace(/^v/, ""),
    canSeeSettings:
      auth.can(principal, Capabilities.read_feature) &&
      context.get(headscaleConfigContext).readable(),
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

export default function OverviewPage({ loaderData }: Route.ComponentProps) {
  const app = useRouteLoaderData<typeof appLoader>("layout/app");
  return <Overview {...loaderData} healthy={app?.isHealthy === true} />;
}
