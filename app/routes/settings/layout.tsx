import { NavLink, Outlet } from "react-router";

import PageHeader from "~/components/page-header";
import { useI18n } from "~/i18n/provider";
import { authContext, headscaleConfigContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";

import type { Route } from "./+types/layout";

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const principal = await auth.require(request);
  const headscaleConfig = context.get(headscaleConfigContext);

  return {
    hasRestrictions: headscaleConfig.writable() && headscaleConfig.hasOIDCConfig(),
    canConfigure: auth.can(principal, Capabilities.configure_iam),
  };
}

export default function Layout({ loaderData }: Route.ComponentProps) {
  const { t } = useI18n();
  const items = [
    ...(loaderData.canConfigure
      ? [
          { to: "/settings/headscale", label: t("control.title") },
          { to: "/settings/auth-requests", label: t("control.auth.title") },
        ]
      : []),
    ...(loaderData.hasRestrictions
      ? [{ to: "/settings/restrictions", label: t("restrictions.title") }]
      : []),
    { to: "/settings/agent", label: t("agent.title") },
  ];
  return (
    <>
      <PageHeader title={t("settings.title")} description={t("settings.description")} />
      <div className="ui-settings-grid">
        <nav className="ui-panel ui-settings-nav" aria-label={t("settings.title")}>
          <div className="ui-subnav-caption">{t("settings.title")}</div>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              prefetch="intent"
              className="ui-settings-link focus-ring"
            >
              {item.label}
            </NavLink>
          ))}
          <div className="ui-subnav-caption">{t("settings.related")}</div>
          <NavLink to="/settings/auth-keys" className="ui-settings-link focus-ring">
            {t("nav.authKeys")} →
          </NavLink>
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </>
  );
}
