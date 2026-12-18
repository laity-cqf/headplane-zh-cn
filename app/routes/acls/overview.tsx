import { Eye, FlaskConical, KeyRound, Pencil, Shield, TagsIcon, Terminal } from "lucide-react";
import type { ReactNode } from "react";
import { Suspense, lazy, useMemo, useState } from "react";
import { useFetcher } from "react-router";

import Button from "~/components/button";
import Callout from "~/components/callout";
import Code from "~/components/code";
import Link from "~/components/link";
import PageError from "~/components/page-error";
import PageHeader from "~/components/page-header";
import StatCard from "~/components/stat-card";
import { Tabs, TabsList, TabsPanel, TabsTab } from "~/components/tabs";
import { Message, useI18n } from "~/i18n/provider";
import {
  parsePolicy,
  policyDestinations,
  policySources,
  serializePolicy,
  type Policy,
} from "~/utils/acl-policy";
import { toastClientAction } from "~/utils/toast";

import type { Route } from "./+types/overview";
import { aclAction } from "./acl-action";
import { aclLoader } from "./acl-loader";
import ExtensionsEditor from "./components/extensions-editor";
import Fallback from "./components/fallback";
import RulesEditor from "./components/rules-editor";
import TagsGroupsEditor from "./components/tags-groups-editor";

const LazyEditor = lazy(() =>
  import("./components/cm.client").then((m) => ({ default: m.Editor })),
);
const LazyDiffer = lazy(() =>
  import("./components/cm.client").then((m) => ({ default: m.Differ })),
);

export const loader = aclLoader;
export const action = aclAction;
export const clientAction = toastClientAction;

export default function Page({
  loaderData: {
    access,
    writable,
    canEditGrants,
    canCheckPolicy,
    canEditSshEnvironment,
    policy,
    revision,
    users,
    tagUsage,
  },
}: Route.ComponentProps) {
  const { locale, t } = useI18n();
  const [codePolicy, setCodePolicy] = useState(policy);
  const [checkedPolicy, setCheckedPolicy] = useState<string>();
  const [savedPolicy, setSavedPolicy] = useState(policy);
  if (savedPolicy !== policy && (codePolicy === savedPolicy || codePolicy === policy)) {
    setSavedPolicy(policy);
    setCodePolicy(policy);
  }

  const fetcher = useFetcher<{
    success: boolean;
    error?: string;
    errorDetail?: string;
    operation?: string;
  }>();
  const checker = useFetcher<{
    success: boolean;
    error?: string;
    errorDetail?: string;
    operation?: string;
  }>();
  const conflict = savedPolicy !== policy;
  const disabled = !access || !writable; // Disable if no permission or not writable

  const parsed = useMemo(() => parsePolicy(codePolicy, locale), [codePolicy, locale]);
  const sources = useMemo(
    () => (parsed.ok ? policySources(parsed.policy, users) : []),
    [parsed, users],
  );
  const destinations = useMemo(
    () => (parsed.ok ? policyDestinations(parsed.policy, users) : []),
    [parsed, users],
  );

  // The structured editors round-trip through the policy text, so the file
  // editor, the diff view and Save all work off one source of truth.
  function applyPolicy(next: Policy) {
    setCodePolicy(serializePolicy(next));
  }

  function structuredPanel(render: (value: Policy) => ReactNode) {
    if (!parsed.ok) {
      return (
        <div className="p-4">
          <Callout
            className="my-4 max-w-2xl"
            title={t("acls.visualUnavailableTitle")}
            variant="error"
          >
            <Message
              id="acls.visualUnavailable"
              values={{ error: parsed.error, tab: <Code>{t("acls.editFile")}</Code> }}
            />
          </Callout>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-3.5">
        {parsed.hasComments ? (
          <Callout className="my-4 max-w-2xl" title={t("acls.commentsTitle")} variant="warning">
            {t("acls.comments")}
          </Callout>
        ) : null}
        {render(parsed.policy)}
      </div>
    );
  }

  return (
    <div className="ui-acl-page">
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
        title={t("nav.policy")}
      />
      {parsed.ok ? (
        <div className="overview-grid overview-grid-four mb-3.5">
          <StatCard label={t("acls.statAccess")} value={parsed.policy.acls.length} />
          <StatCard label={t("acls.statGrants")} value={parsed.policy.grants.length} />
          <StatCard label={t("acls.statSsh")} value={parsed.policy.ssh.length} />
          <StatCard
            label={t("acls.statIdentities")}
            value={
              Object.keys(parsed.policy.tagOwners).length + Object.keys(parsed.policy.groups).length
            }
          />
        </div>
      ) : null}
      {!access ? (
        <Callout className="my-4 max-w-2xl" title={t("acls.restrictedTitle")} variant="warning">
          {t("acls.restricted")}
        </Callout>
      ) : !writable ? (
        <Callout className="my-4 max-w-2xl" title={t("acls.readOnlyTitle")} variant="error">
          <Message
            id="acls.readOnly"
            values={{
              file: <Code>file</Code>,
              setting: <Code>policy.mode</Code>,
              database: <Code>database</Code>,
            }}
          />
        </Callout>
      ) : undefined}
      {conflict && (
        <Callout className="my-4 max-w-2xl" variant="warning">
          {t("acls.policyChanged")}
        </Callout>
      )}
      {fetcher.data?.success === false && (
        <Callout className="my-4 max-w-2xl" title={t("acls.saveError")} variant="error">
          {fetcher.data.errorDetail ?? fetcher.data.error}
        </Callout>
      )}
      <div className="ui-save-toolbar">
        <span className="mr-auto text-xs" role="status">
          {codePolicy !== policy ? t("acls.unsaved") : t("acls.saved")}
        </span>{" "}
        <Button
          className="mr-2"
          disabled={
            disabled ||
            conflict ||
            fetcher.state !== "idle" ||
            codePolicy.trim().length === 0 ||
            !parsed.ok ||
            codePolicy === policy
          }
          onClick={() => {
            fetcher.submit({ action_id: "save", policy: codePolicy, revision }, { method: "POST" });
          }}
          variant="primary"
        >
          {t("acls.save")}
        </Button>
        <Button
          disabled={disabled || fetcher.state !== "idle" || codePolicy === policy}
          onClick={() => {
            // Reset the editor to the original policy
            setCodePolicy(policy);
          }}
        >
          {t("acls.discard")}
        </Button>
      </div>
      <Tabs className="mb-4" label={t("acls.editor")} defaultValue="acl">
        <TabsList>
          <TabsTab value="acl">
            <div className="flex items-center gap-2">
              <Shield className="p-1" />
              <span>{t("acls.accessRules")}</span>
            </div>
          </TabsTab>
          {canEditGrants ? (
            <TabsTab value="grants">
              <div className="flex items-center gap-2">
                <KeyRound className="p-1" />
                <span>{t("acls.grants")}</span>
              </div>
            </TabsTab>
          ) : null}
          <TabsTab value="ssh">
            <div className="flex items-center gap-2">
              <Terminal className="p-1" />
              <span>{t("acls.sshRules")}</span>
            </div>
          </TabsTab>
          <TabsTab value="tags">
            <div className="flex items-center gap-2">
              <TagsIcon className="p-1" />
              <span>{t("acls.tagsGroups")}</span>
            </div>
          </TabsTab>
          <TabsTab value="extensions">{t("policy29.title")}</TabsTab>
          <TabsTab value="edit">
            <div className="flex items-center gap-2">
              <Pencil className="p-1" />
              <span>{t("acls.editFile")}</span>
            </div>
          </TabsTab>
          <TabsTab value="diff">
            <div className="flex items-center gap-2">
              <Eye className="p-1" />
              <span>{t("acls.previewChanges")}</span>
            </div>
          </TabsTab>
          <TabsTab value="preview">
            <div className="flex items-center gap-2">
              <FlaskConical className="p-1" />
              <span>{t("acls.previewRules")}</span>
            </div>
          </TabsTab>
        </TabsList>
        <TabsPanel value="acl">
          {structuredPanel((value) => (
            <RulesEditor
              canEditGrants={canEditGrants}
              canEditSshEnvironment={canEditSshEnvironment}
              destinations={destinations}
              isDisabled={disabled}
              onChange={applyPolicy}
              only="acl"
              policy={value}
              sources={sources}
            />
          ))}
        </TabsPanel>
        {canEditGrants ? (
          <TabsPanel value="grants">
            {structuredPanel((value) => (
              <RulesEditor
                canEditGrants={canEditGrants}
                canEditSshEnvironment={canEditSshEnvironment}
                destinations={destinations}
                isDisabled={disabled}
                onChange={applyPolicy}
                only="grant"
                policy={value}
                sources={sources}
              />
            ))}
          </TabsPanel>
        ) : null}
        <TabsPanel value="ssh">
          {structuredPanel((value) => (
            <RulesEditor
              canEditGrants={canEditGrants}
              canEditSshEnvironment={canEditSshEnvironment}
              destinations={destinations}
              isDisabled={disabled}
              onChange={applyPolicy}
              only="ssh"
              policy={value}
              sources={sources}
            />
          ))}
        </TabsPanel>
        <TabsPanel value="tags">
          {structuredPanel((value) => (
            <>
              <TagsGroupsEditor
                isDisabled={disabled}
                onChange={applyPolicy}
                policy={value}
                tagUsage={tagUsage}
                users={users}
              />
              <RulesEditor
                canEditGrants={canEditGrants}
                canEditSshEnvironment={canEditSshEnvironment}
                destinations={destinations}
                isDisabled={disabled}
                onChange={applyPolicy}
                only="tags"
                policy={value}
                sources={sources}
              />
            </>
          ))}
        </TabsPanel>
        <TabsPanel value="edit">
          <Suspense fallback={<Fallback />}>
            <LazyEditor isDisabled={disabled} onChange={setCodePolicy} value={codePolicy} />
          </Suspense>
        </TabsPanel>
        <TabsPanel value="extensions">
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
        <TabsPanel value="diff">
          <Suspense fallback={<Fallback />}>
            <LazyDiffer left={policy} right={codePolicy} />
          </Suspense>
        </TabsPanel>
        <TabsPanel value="preview">
          <div className="flex flex-col gap-3.5">
            <p>{t(canCheckPolicy ? "policy29.checkDescription" : "policy29.version")}</p>
            <Button
              disabled={
                !canCheckPolicy ||
                !access ||
                !parsed.ok ||
                codePolicy.trim() === "" ||
                checker.state !== "idle"
              }
              onClick={() => {
                setCheckedPolicy(codePolicy);
                checker.submit({ action_id: "check", policy: codePolicy }, { method: "POST" });
              }}
            >
              {t("policy29.check")}
            </Button>
            {checker.data && checkedPolicy === codePolicy && checker.state === "idle" ? (
              <p role={checker.data.success ? "status" : "alert"}>
                {checker.data.success
                  ? t("policy29.checked")
                  : (checker.data.errorDetail ?? checker.data.error)}
              </p>
            ) : null}
          </div>
        </TabsPanel>
      </Tabs>
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return <PageError error={error} page="Access Control" />;
}
