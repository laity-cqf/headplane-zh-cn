import { NavLink, Outlet } from "react-router";

import PageHeader from "~/components/page-header";
import { useI18n } from "~/i18n/provider";
import { authContext, headscaleConfigContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";
import cn from "~/utils/cn";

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
    { to: "/settings/auth-keys", label: t("authKeys.title") },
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
      <PageHeader description={t("settings.description")} title={t("settings.title")} />
      <div className="grid gap-x-5 gap-y-6 md:grid-cols-[12.5rem_minmax(0,1fr)]">
        <nav
          aria-label={t("settings.title")}
          className="bg-surface border-line sticky top-19 flex h-fit min-w-0 flex-col gap-0.5 rounded-xl border p-2 shadow-sm max-md:flex-row max-md:overflow-x-auto"
        >
          {items.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  "focus-ring flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-accent-subtle text-accent font-semibold"
                    : "text-muted hover:bg-hover hover:text-fg",
                )
              }
              key={item.to}
              prefetch="intent"
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </>
  );
}
