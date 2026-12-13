import { ArrowRight, Bot, KeyRound, ServerCog, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import Link from "~/components/link";
import PageError from "~/components/page-error";
import PageHeader from "~/components/page-header";
import { useI18n } from "~/i18n/provider";
import { authContext, headscaleConfigContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";

import type { Route } from "./+types/overview";

export async function loader({ request, context }: Route.LoaderArgs) {
  const headscaleConfig = context.get(headscaleConfigContext);
  const auth = context.get(authContext);
  const principal = await auth.require(request);

  return {
    config: headscaleConfig.writable(),
    hasOidcConfig: headscaleConfig.hasOIDCConfig(),
    canConfigure: auth.can(principal, Capabilities.configure_iam),
  };
}

export default function Page({
  loaderData: { config, hasOidcConfig, canConfigure },
}: Route.ComponentProps) {
  const { t } = useI18n();
  return (
    <div className="max-w-(--breakpoint-lg)">
      <PageHeader description={t("settings.description")} title={t("settings.title")} />
      <div className="grid gap-3 sm:grid-cols-2">
        <SettingsTile
          description={t("authKeys.description")}
          icon={<KeyRound aria-hidden="true" className="size-5" />}
          title={t("authKeys.title")}
          to="/settings/auth-keys"
        />
        <SettingsTile
          description={t("agent.description")}
          icon={<Bot aria-hidden="true" className="size-5" />}
          title={t("agent.title")}
          to="/settings/agent"
        />
        {canConfigure ? (
          <>
            <SettingsTile
              description={t("control.description")}
              icon={<ServerCog aria-hidden="true" className="size-5" />}
              title={t("control.title")}
              to="/settings/headscale"
            />
            <SettingsTile
              description={t("control.auth.description")}
              icon={<ShieldCheck aria-hidden="true" className="size-5" />}
              title={t("control.auth.title")}
              to="/settings/auth-requests"
            />
          </>
        ) : null}
        {config && hasOidcConfig ? (
          <SettingsTile
            description={t("restrictions.description")}
            icon={<ShieldCheck aria-hidden="true" className="size-5" />}
            title={t("restrictions.title")}
            to="/settings/restrictions"
          />
        ) : null}
      </div>
    </div>
  );
}

function SettingsTile({
  description,
  icon,
  title,
  to,
}: {
  description: string;
  icon: ReactNode;
  title: string;
  to: string;
}) {
  return (
    <Link
      className="group rounded-xl border border-mist-200 bg-white p-4 shadow-sm transition-colors hover:border-mist-300 hover:bg-mist-50 focus:ring-2 focus:ring-indigo-500/40 focus:outline-hidden dark:border-mist-800 dark:bg-mist-900 dark:hover:border-mist-700 dark:hover:bg-mist-800/70"
      to={to}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-lg bg-mist-100 text-indigo-600 dark:bg-mist-800 dark:text-indigo-300">
          {icon}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 text-mist-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300"
        />
      </div>
      <h2 className="font-semibold text-mist-900 dark:text-mist-100">{title}</h2>
      <p className="mt-1.5 text-sm leading-5 text-mist-600 dark:text-mist-300">{description}</p>
    </Link>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useI18n();
  return <PageError error={error} page={t("settings.title")} />;
}
