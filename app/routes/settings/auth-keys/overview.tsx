import { useMemo, useState } from "react";
import { data } from "react-router";

import Button from "~/components/button";
import Callout from "~/components/callout";
import FilterDropdown from "~/components/filter-dropdown";
import Link from "~/components/link";
import PageError from "~/components/page-error";
import PageHeader from "~/components/page-header";
import StatCard from "~/components/stat-card";
import { Table, TableBody, TableHeader } from "~/components/table";
import { Tabs, TabsList, TabsPanel, TabsTab } from "~/components/tabs";
import { getLocale } from "~/i18n/locale.server";
import { translate } from "~/i18n/messages";
import { Message, useI18n } from "~/i18n/provider";
import {
  appConfigContext,
  authContext,
  headscaleLiveStoreContext,
  requestApiContext,
} from "~/server/context";
import { usersResource } from "~/server/headscale/live-store";
import { isUserPrincipal } from "~/server/web/auth";
import { Capabilities } from "~/server/web/roles";
import type { User, PreAuthKey } from "~/types";
import { toastClientAction } from "~/utils/toast";
import { getUserDisplayName } from "~/utils/user";

import { RegisterMachineDialog } from "../../machines/dialogs/new";
import type { Route } from "./+types/overview";
import { authKeysAction } from "./actions";
import AuthKeyRow from "./auth-key-row";
import AddAuthKey from "./dialogs/add-auth-key";
import { visibleAuthKeys } from "./visible-keys.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const config = context.get(appConfigContext);
  const getRequestApi = context.get(requestApiContext);
  const headscaleLiveStore = context.get(headscaleLiveStoreContext);

  const { principal, api } = await getRequestApi(request);
  const canGenerateAny = auth.can(principal, Capabilities.generate_authkeys);
  const canGenerateOwn = auth.can(principal, Capabilities.generate_own_authkeys);
  if (!canGenerateAny && !canGenerateOwn) {
    throw data(translate(await getLocale(request), "authKeys.noAccess"), {
      status: 403,
    });
  }

  const usersSnap = await headscaleLiveStore.get(usersResource, api);
  const { users, keys, missing } = await visibleAuthKeys(
    api,
    principal,
    usersSnap.data,
    canGenerateAny,
  );

  return {
    access: canGenerateAny || canGenerateOwn,
    canRegister: auth.can(principal, Capabilities.write_machines),
    currentHeadscaleUserId: isUserPrincipal(principal) ? principal.user.headscaleUserId : undefined,
    currentSubject: isUserPrincipal(principal) ? principal.user.subject : undefined,
    keys,
    missing,
    selfServiceOnly: !canGenerateAny && canGenerateOwn,
    url: config.headscale.public_url ?? config.headscale.url,
    users,
  };
}

export const action = authKeysAction;
export const clientAction = toastClientAction;

const STATUS_OPTIONS = [
  { value: "active", labelKey: "authKeys.active" },
  { value: "expired", labelKey: "authKeys.expired" },
  { value: "reusable", labelKey: "authKeys.reusable" },
  { value: "ephemeral", labelKey: "authKeys.ephemeral" },
] as const;

type Status = (typeof STATUS_OPTIONS)[number]["value"];

const TAG_ONLY = "__tag_only";

export default function Page({
  loaderData: {
    keys,
    missing,
    users,
    url,
    access,
    canRegister,
    selfServiceOnly,
    currentHeadscaleUserId,
    currentSubject,
  },
}: Route.ComponentProps) {
  const { locale, t } = useI18n();
  const [registerOpen, setRegisterOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [status, setStatus] = useState<Status | null>("active");
  const allKeys = keys.flatMap(({ preAuthKeys }) => preAuthKeys);

  const userOptions = [
    ...keys
      .filter((k): k is { user: User; preAuthKeys: PreAuthKey[] } => k.user !== null)
      .map(({ user }) => ({ value: user.id, label: getUserDisplayName(user, locale) })),
    ...(keys.some(({ user }) => user === null)
      ? [{ value: TAG_ONLY, label: t("authKeys.tagsOnly") }]
      : []),
  ];

  const filteredKeys = useMemo(() => {
    const now = new Date();
    return keys
      .filter(({ user }) => {
        if (selectedUser === null) {
          return true;
        }

        if (selectedUser === TAG_ONLY) {
          return user === null;
        }

        return user?.id === selectedUser;
      })
      .flatMap(({ preAuthKeys }) => preAuthKeys)
      .filter((key) => {
        const isPastExpiry = new Date(key.expiration) < now;

        switch (status) {
          case null:
            return true;
          case "ephemeral":
            return key.ephemeral;
          case "reusable":
            return key.reusable;
          case "expired":
            return isPastExpiry;
          case "active":
            return !isPastExpiry;
        }
      })
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }, [keys, selectedUser, status]);

  return (
    <>
      <PageHeader
        actions={
          access ? (
            <AddAuthKey
              currentHeadscaleUserId={currentHeadscaleUserId}
              currentSubject={currentSubject}
              selfServiceOnly={selfServiceOnly}
              url={url}
              users={users}
            />
          ) : undefined
        }
        description={
          <Message
            id="authKeys.description"
            values={{
              docs: (
                <Link external styled to="https://tailscale.com/kb/1085/auth-keys/">
                  {t("common.docs")}
                </Link>
              ),
            }}
          />
        }
        title={t("nav.authKeys")}
      />
      <Tabs defaultValue="register" label={t("authKeys.title")}>
        <TabsList className="mb-4">
          <TabsTab value="register">{t("authKeys.registerTab")}</TabsTab>
          <TabsTab value="generate">{t("authKeys.generateTab")}</TabsTab>
        </TabsList>
        <TabsPanel value="register">
          <div className="overview-grid overview-grid-two">
            <div className="ui-panel p-[17px]">
              <h3 className="font-semibold">{t("authKeys.registerViaKey")}</h3>
              <p className="text-muted mt-1.5 text-xs leading-relaxed">
                {t("authKeys.registerHint")}
              </p>
              {canRegister ? (
                <div className="mt-4">
                  <>
                    <Button variant="primary" onClick={() => setRegisterOpen(true)}>
                      {t("authKeys.registerDevice")}
                    </Button>
                    <RegisterMachineDialog
                      server={url}
                      users={users}
                      open={registerOpen}
                      onOpenChange={setRegisterOpen}
                    />
                  </>
                </div>
              ) : null}
              <p className="text-muted mt-4 text-[11.5px]">{t("authKeys.serverUrl")}</p>
              <code className="bg-subtle border-line mt-1 block rounded-md border p-2.5 font-mono text-[11.5px] break-all">
                {url}
              </code>
              <p className="text-muted mt-3.5 text-[11.5px]">{t("authKeys.joinCommand")}</p>
              <code className="bg-subtle border-line mt-1 block rounded-md border p-2.5 font-mono text-[11px] break-all">
                tailscale up --login-server={url}
              </code>
              <p className="text-faint mt-4 text-[11px] leading-relaxed">
                {t("authKeys.registerNote")}
              </p>
            </div>
            <div className="ui-panel p-[17px]">
              <h3 className="font-semibold">{t("authKeys.generateShort")}</h3>
              <p className="text-muted mt-1.5 text-xs leading-relaxed">
                {t("authKeys.generateHint")}
              </p>
              {access ? (
                <div className="mt-4">
                  <AddAuthKey
                    currentHeadscaleUserId={currentHeadscaleUserId}
                    currentSubject={currentSubject}
                    selfServiceOnly={selfServiceOnly}
                    url={url}
                    users={users}
                  />
                </div>
              ) : (
                <Callout className="mt-4">{t("authKeys.noPermission")}</Callout>
              )}
            </div>
          </div>
        </TabsPanel>
        <TabsPanel value="generate">
          <div className="overview-grid overview-grid-four mb-3.5">
            <StatCard label={t("authKeys.total")} value={allKeys.length} />
            <StatCard
              label={t("authKeys.active")}
              value={allKeys.filter((k) => Date.parse(k.expiration) > Date.now()).length}
            />
            <StatCard
              label={t("authKeys.expired")}
              value={allKeys.filter((k) => Date.parse(k.expiration) <= Date.now()).length}
            />
            <StatCard
              label={t("authKeys.reusable")}
              value={allKeys.filter((k) => k.reusable).length}
            />
          </div>
          {!access && <Callout className="mb-6">{t("authKeys.noPermission")}</Callout>}
          {missing.length > 0 && (
            <Callout className="mb-6" title={t("authKeys.partialTitle")} variant="error">
              {t("authKeys.partialDescription", {
                users: missing.map(({ user }) => getUserDisplayName(user, locale)).join(", "),
              })}
            </Callout>
          )}
          {allKeys.length === 0 ? (
            <p className="text-muted text-sm">{t("authKeys.empty")}</p>
          ) : (
            <>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {userOptions.length > 1 && (
                  <FilterDropdown
                    label={t("authKeys.user")}
                    onChange={setSelectedUser}
                    options={userOptions}
                    value={selectedUser}
                  />
                )}
                <FilterDropdown
                  label={t("authKeys.status")}
                  onChange={(value) => setStatus(value as Status | null)}
                  options={STATUS_OPTIONS.map(({ value, labelKey }) => ({
                    value,
                    label: t(labelKey),
                  }))}
                  value={status}
                />
                <span className="text-muted ml-auto text-xs tabular-nums">
                  {t(filteredKeys.length === 1 ? "authKeys.countOne" : "authKeys.countMany", {
                    count: filteredKeys.length,
                  })}
                </span>
              </div>
              {filteredKeys.length === 0 ? (
                <p className="text-muted border-line border-t py-2.5 text-sm">
                  {t("authKeys.noMatches")}
                </p>
              ) : (
                <Table>
                  <thead>
                    <tr>
                      <TableHeader>{t("authKeys.key")}</TableHeader>
                      <TableHeader>{t("authKeys.user")}</TableHeader>
                      <TableHeader>{t("authKeys.expires")}</TableHeader>
                      <TableHeader>{t("authKeys.created")}</TableHeader>
                      <TableHeader className="w-20">
                        <span className="sr-only">{t("common.actions")}</span>
                      </TableHeader>
                    </tr>
                  </thead>
                  <TableBody>
                    {filteredKeys.map((key) => {
                      // Headscale reports some users by email instead of id.
                      // https://github.com/juanfont/headscale/issues/2520
                      const user = key.user ? users.find((u) => u.id === key.user?.id) : null;
                      if (user === undefined) {
                        return null;
                      }

                      return <AuthKeyRow authKey={key} key={key.id} user={user} />;
                    })}
                  </TableBody>
                </Table>
              )}
            </>
          )}
        </TabsPanel>
      </Tabs>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useI18n();
  return <PageError error={error} page={t("authKeys.page")} />;
}
