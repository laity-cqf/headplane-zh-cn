import {
  AlertCircle,
  Eye,
  FlaskConical,
  KeyRound,
  LoaderCircle,
  Pencil,
  Route as RouteIcon,
  Shield,
  Tags,
  Terminal,
  TagsIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { isRouteErrorResponse, useFetcher, useRevalidator, useSearchParams } from "react-router";

import Button from "~/components/button";
import Card from "~/components/card";
import Code from "~/components/code";
import Link from "~/components/link";
import Notice from "~/components/notice";
import PageError from "~/components/page-error";
import PageHeader from "~/components/page-header";
import { Tabs, TabsList, TabsPanel, TabsTab } from "~/components/tabs";
import { Message, useI18n } from "~/i18n/provider";
import { isApiError } from "~/server/headscale/api/error-client";
import {
  parsePolicy,
  policyDestinations,
  policySources,
  serializePolicy,
  type Policy,
} from "~/utils/acl-policy";
import cn from "~/utils/cn";
import toast from "~/utils/toast";

import type { Route } from "./+types/overview";
import { aclAction } from "./acl-action";
import { aclLoader } from "./acl-loader";
import ExtensionsEditor from "./components/extensions-editor";
import Fallback from "./components/fallback";
import RulesEditor from "./components/rules-editor";
import SubnetRoutes from "./components/subnet-routes";
import TagsGroupsEditor from "./components/tags-groups-editor";

const LazyEditor = lazy(() =>
  import("./components/cm.client").then((m) => ({ default: m.Editor })),
);
const LazyDiffer = lazy(() =>
  import("./components/cm.client").then((m) => ({ default: m.Differ })),
);
export const loader = aclLoader;
export const action = aclAction;

export default function Page({
  loaderData: {
    access,
    writable,
    canEditGrants,
    canCheckPolicy,
    canEditSshEnvironment,
    canReadRoutes,
    subnetRoutes,
    routesLoaded,
    policy,
    users,
    tagUsage,
  },
}: Route.ComponentProps) {
  const { locale, t } = useI18n();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "approvers" ? "approvers" : "access";
  const [codePolicy, setCodePolicy] = useState(policy);
  const fetcher = useFetcher<typeof action>();
  const { revalidate } = useRevalidator();
  const disabled = !access || !writable; // Disable if no permission or not writable

  // Keep model references stable when only the language changes: dialog
  // effects use those references to initialize their drafts.
  const parsed = useMemo(() => parsePolicy(codePolicy), [codePolicy]);
  const hasChanges = codePolicy !== policy;
  const sources = useMemo(
    () => (parsed.ok ? policySources(parsed.policy, users) : []),
    [parsed, users],
  );
  const destinations = useMemo(
    () => (parsed.ok ? policyDestinations(parsed.policy, users) : []),
    [parsed, users],
  );

  useEffect(() => {
    // Update the codePolicy when the loader data changes
    if (policy !== codePolicy) {
      setCodePolicy(policy);
    }
  }, [policy]);

  useEffect(() => {
    if (!fetcher.data) {
      // No data yet, return
      return;
    }

    if (fetcher.data.success === true) {
      toast(t(fetcher.data.operation === "check" ? "policy29.checked" : "acls.success.saved"));
      if (fetcher.data.operation === "save") revalidate();
    }
  }, [fetcher.data]);

  // The structured editors round-trip through the policy text, so the file
  // editor, the diff view and Save all work off one source of truth.
  function applyPolicy(next: Policy) {
    setCodePolicy(serializePolicy(next));
  }

  function structuredPanel(render: (value: Policy) => ReactNode) {
    if (!parsed.ok) {
      const localized = parsePolicy(codePolicy, locale);
      return (
        <div className="p-4">
          <Notice title={t("acls.visualUnavailableTitle")} variant="error">
            <Message
              id="acls.visualUnavailable"
              values={{
                error: localized.ok ? parsed.error : localized.error,
                tab: <Code>{t("acls.editFile")}</Code>,
              }}
            />
          </Notice>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4 p-4">
        {parsed.hasComments ? (
          <Notice title={t("acls.commentsTitle")} variant="warning">
            {t("acls.comments")}
          </Notice>
        ) : null}
        {render(parsed.policy)}
      </div>
    );
  }

  const summary = parsed.ok
    ? [
        {
          icon: Shield,
          label: t("acls.accessRules"),
          tone: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
          value: parsed.policy.acls.length,
        },
        {
          icon: KeyRound,
          label: t("acls.grants"),
          tone: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
          value: parsed.policy.grants.length,
        },
        {
          icon: Terminal,
          label: t("acls.sshRules"),
          tone: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
          value: parsed.policy.ssh.length,
        },
        {
          icon: Tags,
          label: t("acls.tagsAliases"),
          tone: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
          value:
            Object.keys(parsed.policy.groups).length + Object.keys(parsed.policy.tagOwners).length,
        },
      ]
    : [];

  return (
    <div className="w-full min-w-0">
      <PageHeader
        description={
          <Message
            id="acls.description"
            values={{
              tailscale: (
                <Link external styled to="https://tailscale.com/kb/1018/acls">
                  {t("acls.tailscaleGuide")}
                </Link>
              ),
              headscale: (
                <Link external styled to="https://headscale.net/stable/ref/acls/">
                  {t("acls.headscaleDocs")}
                </Link>
              ),
            }}
          />
        }
        className="mb-4"
        title={t("acls.title")}
      />
      {!access ? (
        <Notice title={t("acls.restrictedTitle")} variant="warning">
          {t("acls.restricted")}
        </Notice>
      ) : !writable ? (
        <Notice title={t("acls.readOnlyTitle")} variant="error">
          <Message
            id="acls.readOnly"
            values={{
              file: <Code>file</Code>,
              setting: <Code>policy.mode</Code>,
              database: <Code>database</Code>,
            }}
          />
        </Notice>
      ) : undefined}
      {summary.length > 0 ? (
        <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {summary.map(({ icon: Icon, label, tone, value }) => (
            <div
              className="flex min-w-0 items-center gap-3 rounded-xl border border-mist-200 bg-white p-3.5 shadow-sm sm:p-4 dark:border-mist-800 dark:bg-mist-900/70"
              key={label}
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tone}`}
              >
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-mist-600 sm:text-sm dark:text-mist-300">
                  {label}
                </p>
                <p className="mt-0.5 text-2xl leading-none font-semibold text-mist-950 tabular-nums dark:text-mist-50">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {fetcher.data?.error !== undefined ? (
        <Notice title={t("acls.error.syntaxTitle")} variant="error">
          {fetcher.data.errorDetail}
        </Notice>
      ) : undefined}
      <Tabs className="mb-5" label={t("acls.editor")} defaultValue={initialTab} key={initialTab}>
        <div className="rounded-2xl border border-mist-200 bg-white shadow-sm dark:border-mist-800 dark:bg-mist-900/60">
          <div className="sticky top-16 z-20 rounded-t-2xl border-b border-mist-200 bg-white/95 shadow-sm backdrop-blur dark:border-mist-800 dark:bg-mist-950/95">
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-4">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium",
                  hasChanges
                    ? "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300"
                    : "bg-mist-100 text-mist-600 dark:bg-mist-800 dark:text-mist-300",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    hasChanges ? "bg-amber-500" : "bg-mist-400 dark:bg-mist-500",
                  )}
                />
                {t(hasChanges ? "acls.modifiedLabel" : "acls.noChanges")}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  disabled={disabled || fetcher.state !== "idle" || !hasChanges}
                  onClick={() => setCodePolicy(policy)}
                >
                  {t("acls.discard")}
                </Button>
                <Button
                  disabled={
                    disabled ||
                    fetcher.state !== "idle" ||
                    codePolicy.length === 0 ||
                    !parsed.ok ||
                    !hasChanges
                  }
                  onClick={() => {
                    const formData = new FormData();
                    formData.append("policy", codePolicy);
                    fetcher.submit(formData, { method: "PATCH" });
                  }}
                  variant="heavy"
                >
                  {fetcher.state !== "idle" ? (
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                  ) : null}
                  {t("acls.save")}
                </Button>
              </div>
            </div>
            <TabsList className="w-full max-w-none flex-nowrap gap-1 overflow-x-auto rounded-none border-0 bg-mist-100/70 px-2 py-2 sm:px-3 dark:bg-mist-900/80">
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="access"
              >
                {t("acls.accessRules")}
              </TabsTab>
              {canEditGrants ? (
                <TabsTab
                  className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                  value="grants"
                >
                  {t("acls.grants")}
                </TabsTab>
              ) : null}
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="ssh"
              >
                {t("acls.sshRules")}
              </TabsTab>
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="approvers"
              >
                {t("acls.autoApprovers")}
              </TabsTab>
              {canReadRoutes ? (
                <TabsTab
                  className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                  value="routes"
                >
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <RouteIcon className="size-4" />
                    <span>{t("acls.subnetRoutes")}</span>
                  </div>
                </TabsTab>
              ) : null}
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="tags"
              >
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <TagsIcon className="size-4" />
                  <span>{t("acls.tagsGroups")}</span>
                </div>
              </TabsTab>
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="extensions"
              >
                <span className="whitespace-nowrap">{t("policy29.title")}</span>
              </TabsTab>
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="edit"
              >
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Pencil className="size-4" />
                  <span>{t("acls.editFile")}</span>
                </div>
              </TabsTab>
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="diff"
              >
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Eye className="size-4" />
                  <span>{t("acls.previewChanges")}</span>
                </div>
              </TabsTab>
              <TabsTab
                className="h-10 shrink-0 rounded-lg border-0 px-3 py-2 text-sm font-medium text-mist-600 hover:bg-white/70 hover:text-mist-950 data-[selected]:bg-white data-[selected]:text-indigo-700 data-[selected]:shadow-sm dark:text-mist-300 dark:hover:bg-mist-800 dark:hover:text-white dark:data-[selected]:bg-mist-800 dark:data-[selected]:text-indigo-300"
                value="preview"
              >
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <FlaskConical className="size-4" />
                  <span>{t("acls.previewRules")}</span>
                </div>
              </TabsTab>
            </TabsList>
          </div>
          <TabsPanel className="min-h-80 rounded-none border-0" value="access">
            {structuredPanel((value) => (
              <RulesEditor
                canEditGrants={canEditGrants}
                canEditSshEnvironment={canEditSshEnvironment}
                destinations={destinations}
                isDisabled={disabled}
                onChange={applyPolicy}
                policy={value}
                section="acl"
                sources={sources}
              />
            ))}
          </TabsPanel>
          {canEditGrants ? (
            <TabsPanel className="min-h-80 rounded-none border-0" value="grants">
              {structuredPanel((value) => (
                <RulesEditor
                  canEditGrants={canEditGrants}
                  canEditSshEnvironment={canEditSshEnvironment}
                  destinations={destinations}
                  isDisabled={disabled}
                  onChange={applyPolicy}
                  policy={value}
                  section="grants"
                  sources={sources}
                />
              ))}
            </TabsPanel>
          ) : null}
          <TabsPanel className="min-h-80 rounded-none border-0" value="ssh">
            {structuredPanel((value) => (
              <RulesEditor
                canEditGrants={canEditGrants}
                canEditSshEnvironment={canEditSshEnvironment}
                destinations={destinations}
                isDisabled={disabled}
                onChange={applyPolicy}
                policy={value}
                section="ssh"
                sources={sources}
              />
            ))}
          </TabsPanel>
          <TabsPanel className="min-h-80 rounded-none border-0" value="approvers">
            {structuredPanel((value) => (
              <RulesEditor
                canEditGrants={canEditGrants}
                canEditSshEnvironment={canEditSshEnvironment}
                destinations={destinations}
                isDisabled={disabled}
                onChange={applyPolicy}
                policy={value}
                section="approvers"
                sources={sources}
              />
            ))}
          </TabsPanel>
          {canReadRoutes ? (
            <TabsPanel className="min-h-80 rounded-none border-0" value="routes">
              <SubnetRoutes loaded={routesLoaded} routes={subnetRoutes} />
            </TabsPanel>
          ) : null}
          <TabsPanel className="min-h-80 rounded-none border-0" value="tags">
            {structuredPanel((value) => (
              <TagsGroupsEditor
                isDisabled={disabled}
                onChange={applyPolicy}
                policy={value}
                tagUsage={tagUsage}
                users={users}
              />
            ))}
          </TabsPanel>
          <TabsPanel className="min-h-80 rounded-none border-0" value="edit">
            <Suspense fallback={<Fallback />}>
              <LazyEditor isDisabled={disabled} onChange={setCodePolicy} value={codePolicy} />
            </Suspense>
          </TabsPanel>
          <TabsPanel className="min-h-80 rounded-none border-0" value="extensions">
            {structuredPanel((value) => (
              <ExtensionsEditor
                destinations={destinations}
                isDisabled={disabled}
                onChange={applyPolicy}
                policy={value}
                sources={sources}
                supported={canEditGrants}
              />
            ))}
          </TabsPanel>
          <TabsPanel className="min-h-80 rounded-none border-0" value="diff">
            <Suspense fallback={<Fallback />}>
              <LazyDiffer left={policy} right={codePolicy} />
            </Suspense>
          </TabsPanel>
          <TabsPanel className="min-h-80 rounded-none border-0" value="preview">
            <div className="flex flex-col gap-4 p-4">
              <p>{t(canCheckPolicy ? "policy29.checkDescription" : "policy29.version")}</p>
              <Button
                disabled={
                  !canCheckPolicy ||
                  !access ||
                  !parsed.ok ||
                  codePolicy.trim() === "" ||
                  fetcher.state !== "idle"
                }
                onClick={() =>
                  fetcher.submit({ action_id: "check", policy: codePolicy }, { method: "PATCH" })
                }
              >
                {t("policy29.check")}
              </Button>
              {fetcher.data?.success &&
              fetcher.data.operation === "check" &&
              fetcher.data.policy === codePolicy ? (
                <p role="status">{t("policy29.checked")}</p>
              ) : null}
            </div>
          </TabsPanel>
        </div>
      </Tabs>
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useI18n();
  if (
    isRouteErrorResponse(error) &&
    isApiError(error.data) &&
    error.data.rawData.includes("reading policy from path") &&
    error.data.rawData.includes("no such file or directory")
  ) {
    return (
      <div className="flex flex-col gap-4">
        <Card className="max-w-2xl" variant="flat">
          <div className="flex items-center justify-between gap-4">
            <Card.Title>{t("acls.unavailableTitle")}</Card.Title>
            <AlertCircle className="mb-2 h-6 w-6 text-red-500" />
          </div>
          <Card.Text>
            <Message id="acls.unavailableDetail" values={{ file: <Code>file</Code> }} />
          </Card.Text>
        </Card>
        <Card className="max-w-2xl" variant="flat">
          <Card.Text>{t("acls.unavailableSteps")}</Card.Text>
          <ul className="mt-2 ml-4 list-outside list-disc space-y-1 text-sm">
            <li>{t("acls.createMissingFile")}</li>
            <li>
              <Message id="acls.switchDatabase" values={{ database: <Code>database</Code> }} />
            </li>
          </ul>
        </Card>
      </div>
    );
  }

  return <PageError error={error} page={t("nav.policy")} />;
}
