import { data } from "react-router";

import Link from "~/components/link";
import { getLocale } from "~/i18n/locale.server";
import { createTranslator } from "~/i18n/messages";
import { useI18n } from "~/i18n/provider";
import { authContext, requestApiContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";
import log from "~/utils/log";
import { groupSubnetRoutes } from "~/utils/subnet-routes";

import type { Route } from "./+types/subnet-routes";
import SubnetRoutes from "./acls/components/subnet-routes";

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const principal = await auth.require(request);
  if (!auth.can(principal, Capabilities.read_machines)) {
    const t = createTranslator(await getLocale(request));
    throw data(t("action.forbidden"), { status: 403 });
  }
  const { api } = await context.get(requestApiContext)(request);
  const canReadPolicy = auth.can(principal, Capabilities.read_policy);
  try {
    return { routes: groupSubnetRoutes(await api.nodes.list()), loaded: true, canReadPolicy };
  } catch (error) {
    log.warn("api", "Failed to load subnet routes: %s", String(error));
    return { routes: [], loaded: false, canReadPolicy };
  }
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { t } = useI18n();
  return (
    <>
      <SubnetRoutes loaded={loaderData.loaded} routes={loaderData.routes} page />
      {loaderData.canReadPolicy && (
        <Link className="mx-4 text-sm" styled to="/acls?tab=approvers">
          {t("acls.autoApprovers")}
        </Link>
      )}
    </>
  );
}
