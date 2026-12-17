import { ArrowRight, KeyRound, Route, Terminal } from "lucide-react";
import { useState } from "react";

import Chip from "~/components/chip";
import TableList from "~/components/table-list";
import { useI18n } from "~/i18n/provider";
import type { AclRule, Grant, Policy, SshRule } from "~/utils/acl-policy";

import AclRuleDialog from "../dialogs/acl-rule";
import AutoApproverDialog, { type ApproverTarget } from "../dialogs/auto-approver";
import GrantDialog from "../dialogs/grant";
import SshRuleDialog from "../dialogs/ssh-rule";
import { Empty, RowActions, Section } from "./editor-section";

export type RulesSection = "acl" | "grants" | "ssh" | "approvers";

interface RulesEditorProps {
  policy: Policy;
  onChange: (policy: Policy) => void;
  isDisabled: boolean;
  canEditGrants: boolean;
  canEditSshEnvironment: boolean;
  sources: string[];
  destinations: string[];
  section: RulesSection;
}

type Editing =
  | { kind: "acl"; index: number | null }
  | { kind: "ssh"; index: number | null }
  | { kind: "grant"; index: number | null }
  | { kind: "approver"; target?: ApproverTarget }
  | null;

export default function RulesEditor({
  policy,
  onChange,
  isDisabled,
  canEditGrants,
  canEditSshEnvironment,
  sources,
  destinations,
  section,
}: RulesEditorProps) {
  const { t } = useI18n();
  const [editing, setEditing] = useState<Editing>(null);

  const aclRule =
    editing?.kind === "acl" && editing.index !== null ? policy.acls[editing.index] : undefined;
  const sshRule =
    editing?.kind === "ssh" && editing.index !== null ? policy.ssh[editing.index] : undefined;
  const grant =
    editing?.kind === "grant" && editing.index !== null ? policy.grants[editing.index] : undefined;

  function saveAcl(rule: AclRule) {
    const acls = [...policy.acls];
    if (editing?.kind === "acl" && editing.index !== null) {
      acls[editing.index] = rule;
    } else {
      acls.push(rule);
    }
    onChange({ ...policy, acls });
  }

  function saveSsh(rule: SshRule) {
    const ssh = [...policy.ssh];
    if (editing?.kind === "ssh" && editing.index !== null) {
      ssh[editing.index] = rule;
    } else {
      ssh.push(rule);
    }
    onChange({ ...policy, ssh });
  }

  function saveGrant(next: Grant) {
    const grants = [...policy.grants];
    if (editing?.kind === "grant" && editing.index !== null) {
      grants[editing.index] = next;
    } else {
      grants.push(next);
    }
    onChange({ ...policy, grants });
  }

  const { autoApprovers } = policy;

  function setApprovers(target: ApproverTarget, approvers: string[]) {
    if (target === null) {
      onChange({ ...policy, autoApprovers: { ...autoApprovers, exitNode: approvers } });
      return;
    }

    const routes = { ...autoApprovers.routes };
    const previous = editing?.kind === "approver" ? editing.target : undefined;
    if (typeof previous === "string" && previous !== target) {
      delete routes[previous];
    }
    if (approvers.length > 0) {
      routes[target] = approvers;
    } else {
      delete routes[target];
    }
    onChange({ ...policy, autoApprovers: { ...autoApprovers, routes } });
  }

  // Hosts and autogroups cannot approve routes.
  const approverSuggestions = sources.filter(
    (source) => source !== "*" && !source.startsWith("autogroup:") && !(source in policy.hosts),
  );
  const approverTarget = editing?.kind === "approver" ? editing.target : undefined;
  const approverEntries: [ApproverTarget, string[]][] = [
    ...Object.entries(autoApprovers.routes),
    ...(autoApprovers.exitNode.length > 0
      ? [[null, autoApprovers.exitNode] as [ApproverTarget, string[]]]
      : []),
  ];

  return (
    <div className="flex flex-col gap-8">
      {editing?.kind === "approver" ? (
        <AutoApproverDialog
          approvers={
            approverTarget === undefined
              ? undefined
              : approverTarget === null
                ? autoApprovers.exitNode
                : autoApprovers.routes[approverTarget]
          }
          existingRoutes={Object.keys(autoApprovers.routes)}
          exitNodeApprovers={autoApprovers.exitNode}
          isOpen
          onSave={setApprovers}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          suggestions={approverSuggestions}
          target={approverTarget}
        />
      ) : null}

      {editing?.kind === "acl" ? (
        <AclRuleDialog
          destinations={destinations}
          isOpen
          onSave={saveAcl}
          rule={aclRule}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          sources={sources}
        />
      ) : null}
      {editing?.kind === "ssh" ? (
        <SshRuleDialog
          destinations={destinations}
          isOpen
          onSave={saveSsh}
          rule={sshRule}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          sources={sources}
          supportsAcceptEnv={canEditSshEnvironment}
          supportsCheck={canEditGrants}
        />
      ) : null}
      {editing?.kind === "grant" ? (
        <GrantDialog
          destinations={destinations}
          grant={grant}
          isOpen
          onSave={saveGrant}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          sources={sources}
        />
      ) : null}

      {section === "acl" ? (
        <Section
          description={t("acls.accessRulesDescription")}
          isDisabled={isDisabled}
          onAdd={() => setEditing({ kind: "acl", index: null })}
          title={t("acls.accessRules")}
        >
          {policy.acls.length === 0 ? (
            <Empty text={t("acls.noAccessRules")} />
          ) : (
            policy.acls.map((rule, index) => (
              <TableList.Item
                className="flex-col items-stretch gap-2 py-3 md:flex-row md:items-center"
                key={`acl-${index}`}
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  {/* An unknown action is shown verbatim, never relabelled. */}
                  <span className="text-xs font-semibold uppercase opacity-60">
                    {rule.action === "accept" ? t("acls.allow") : rule.action}
                  </span>
                  <ChipRow values={rule.src} />
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-60" />
                  <ChipRow values={rule.dst} />
                  {rule.proto ? <Chip className="uppercase" text={rule.proto} /> : null}
                </div>
                <RowActions
                  isDisabled={isDisabled}
                  onDelete={() =>
                    onChange({ ...policy, acls: policy.acls.filter((_, i) => i !== index) })
                  }
                  onEdit={() => setEditing({ kind: "acl", index })}
                />
              </TableList.Item>
            ))
          )}
        </Section>
      ) : null}

      {section === "grants" && canEditGrants ? (
        <Section
          description={t("acls.grantsDescription")}
          isDisabled={isDisabled}
          onAdd={() => setEditing({ kind: "grant", index: null })}
          title={t("acls.grants")}
        >
          {policy.grants.length === 0 ? (
            <Empty text={t("acls.noGrants")} />
          ) : (
            policy.grants.map((entry, index) => (
              <TableList.Item
                className="flex-col items-stretch gap-2 py-3 md:flex-row md:items-center"
                key={`grant-${index}`}
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <KeyRound className="h-4 w-4 shrink-0 opacity-60" />
                  <ChipRow values={entry.src} />
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-60" />
                  <ChipRow values={entry.dst} />
                  {entry.ip.length > 0 ? (
                    <>
                      <span className="text-xs opacity-60">{t("acls.on")}</span>
                      <ChipRow values={entry.ip} />
                    </>
                  ) : null}
                  {entry.via.length > 0 ? (
                    <>
                      <span className="text-xs opacity-60">{t("acls.via")}</span>
                      <ChipRow values={entry.via} />
                    </>
                  ) : null}
                  {"app" in entry.extra ? <Chip text={t("acls.appCapabilities")} /> : null}
                </div>
                <RowActions
                  isDisabled={isDisabled}
                  onDelete={() =>
                    onChange({ ...policy, grants: policy.grants.filter((_, i) => i !== index) })
                  }
                  onEdit={() => setEditing({ kind: "grant", index })}
                />
              </TableList.Item>
            ))
          )}
        </Section>
      ) : null}

      {section === "ssh" ? (
        <Section
          description={t("acls.sshRulesDescription")}
          isDisabled={isDisabled}
          onAdd={() => setEditing({ kind: "ssh", index: null })}
          title={t("acls.sshRules")}
        >
          {policy.ssh.length === 0 ? (
            <Empty text={t("acls.noSshRules")} />
          ) : (
            policy.ssh.map((rule, index) => (
              <TableList.Item
                className="flex-col items-stretch gap-2 py-3 md:flex-row md:items-center"
                key={`ssh-${index}`}
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <Terminal className="h-4 w-4 shrink-0 opacity-60" />
                  <span className="text-xs font-semibold uppercase opacity-60">
                    {rule.action === "accept"
                      ? t("acls.sshAccept")
                      : rule.action === "check"
                        ? t("acls.sshCheck")
                        : rule.action}
                  </span>
                  <ChipRow values={rule.src} />
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-60" />
                  <ChipRow values={rule.dst} />
                  <span className="text-xs opacity-60">{t("acls.as")}</span>
                  <ChipRow values={rule.users} />
                </div>
                <RowActions
                  isDisabled={isDisabled}
                  onDelete={() =>
                    onChange({ ...policy, ssh: policy.ssh.filter((_, i) => i !== index) })
                  }
                  onEdit={() => setEditing({ kind: "ssh", index })}
                />
              </TableList.Item>
            ))
          )}
        </Section>
      ) : null}
      {section === "approvers" ? (
        <Section
          description={t("acls.autoApproversDescription")}
          isDisabled={isDisabled}
          onAdd={() => setEditing({ kind: "approver" })}
          title={t("acls.autoApprovers")}
        >
          {approverEntries.length === 0 ? (
            <Empty text={t("acls.noAutoApprovers")} />
          ) : (
            approverEntries.map(([target, approvers]) => (
              <TableList.Item key={target ?? "exit-node"}>
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <Route className="h-4 w-4 shrink-0 opacity-60" />
                  <span className={target === null ? "text-sm" : "font-mono text-sm"}>
                    {target ?? t("acls.exitNodes")}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-60" />
                  <ChipRow values={approvers} />
                </div>
                <RowActions
                  isDisabled={isDisabled}
                  onDelete={() => {
                    if (target === null) {
                      onChange({ ...policy, autoApprovers: { ...autoApprovers, exitNode: [] } });
                      return;
                    }
                    const routes = { ...autoApprovers.routes };
                    delete routes[target];
                    onChange({ ...policy, autoApprovers: { ...autoApprovers, routes } });
                  }}
                  onEdit={() => setEditing({ kind: "approver", target })}
                />
              </TableList.Item>
            ))
          )}
        </Section>
      ) : null}
    </div>
  );
}

function ChipRow({ values }: { values: string[] }) {
  return (
    <span className="flex flex-wrap items-center gap-1">
      {values.map((value) => (
        <Chip className="font-mono" key={value} text={value} />
      ))}
    </span>
  );
}
