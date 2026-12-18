import type { ActionFunctionArgs } from "react-router";
import { useLoaderData, useActionData } from "react-router";

import Notice from "~/components/notice";
import PageError from "~/components/page-error";
import PageHeader from "~/components/page-header";
import { getLocale } from "~/i18n/locale.server";
import { createTranslator } from "~/i18n/messages";
import { useI18n } from "~/i18n/provider";
import { authContext, headscaleConfigContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";

import type { Route } from "./+types/overview";
import General from "./components/general";
import ManageDomains from "./components/manage-domains";
import ManageNS from "./components/manage-ns";
import ManageRecords from "./components/manage-records";
import { dnsAction } from "./dns-actions";

// We do not want to expose every config value
export async function loader({ request, context }: Route.LoaderArgs) {
  const t = createTranslator(await getLocale(request));
  const auth = context.get(authContext);
  const headscaleConfig = context.get(headscaleConfigContext);

  if (!headscaleConfig.readable()) {
    throw new Error(t("dns.noConfig"));
  }

  const principal = await auth.require(request);
  const check = auth.can(principal, Capabilities.read_network);
  if (!check) {
    // Not authorized to view this page
    throw new Error(t("dns.viewForbidden"));
  }

  const writablePermission = auth.can(principal, Capabilities.write_network);

  const dns = headscaleConfig.getDNSConfig();

  return {
    ...dns,
    access: writablePermission,
    writable: headscaleConfig.writable(),
  };
}

export async function action(data: ActionFunctionArgs) {
  return dnsAction(data);
}

export default function Page() {
  const { t } = useI18n();
  const data = useLoaderData<typeof loader>();
  const result = useActionData<{ success?: boolean; error?: string }>();

  const allNs: Record<string, string[]> = {};
  for (const key of Object.keys(data.splitDns)) {
    allNs[key] = data.splitDns[key];
  }

  allNs.global = data.nameservers;
  const orderedNs = { global: data.nameservers, ...data.splitDns };
  const isDisabled = data.access === false || data.writable === false;

  return (
    <div className="dns-page">
      <PageHeader title={t("nav.dns")} description={t("dns.pageDescription")} />
      {result?.success === false && result.error && <Notice variant="error">{result.error}</Notice>}
      {data.writable ? undefined : <Notice>{t("dns.readOnly")}</Notice>}
      {data.access ? undefined : <Notice>{t("dns.noPermission")}</Notice>}
      <General
        isDisabled={isDisabled}
        name={data.baseDomain}
        magic={data.magicDns}
        override={data.overrideDns}
      />
      <ManageNS
        isDisabled={isDisabled}
        nameservers={orderedNs}
        overrideLocalDns={data.overrideDns}
      />
      <ManageRecords isDisabled={isDisabled} records={data.extraRecords} />
      <ManageDomains
        isDisabled={isDisabled}
        magic={data.magicDns ? data.baseDomain : undefined}
        searchDomains={data.searchDomains}
      />
    </div>
  );
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const { t } = useI18n();
  return <PageError error={error} page={t("dns.page")} />;
}
