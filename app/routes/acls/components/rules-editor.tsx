import { ArrowRight, KeyRound, Terminal } from "lucide-react";
import { useState } from "react";

import Button from "~/components/button";
import Chip from "~/components/chip";
import List from "~/components/list";
import { useI18n } from "~/i18n/provider";
import type { AclRule, Grant, Policy, SshRule } from "~/utils/acl-policy";

import AclRuleDialog from "../dialogs/acl-rule";
import GrantDialog from "../dialogs/grant";
import HostDialog from "../dialogs/host";
import SshRuleDialog from "../dialogs/ssh-rule";
import { Empty, RowActions, Section } from "./editor-section";

type RulesSection = "acl" | "grant" | "ssh" | "tags";

interface RulesEditorProps {
  policy: Policy;
  onChange: (policy: Policy) => void;
  isDisabled: boolean;
  canEditGrants: boolean;
  canEditSshEnvironment: boolean;
  sources: string[];
  destinations: string[];
  only: RulesSection;
}

type Editing =
  | { kind: "acl"; index: number | null }
  | { kind: "ssh"; index: number | null }
  | { kind: "grant"; index: number | null }
  | { kind: "host"; name: string | null }
  | null;

export default function RulesEditor({
  policy,
  onChange,
  isDisabled,
  canEditGrants,
  canEditSshEnvironment,
  sources,
  destinations,
  only,
}: RulesEditorProps) {
  const { t } = useI18n();
  const [editing, setEditing] = useState<Editing>(null);
  const [grantPage, setGrantPage] = useState(1);
  const [grantPageSize, setGrantPageSize] = useState<number | "all">(20);

  const grantTotal = policy.grants.length;
  const grantEffectiveSize = grantPageSize === "all" ? Math.max(grantTotal, 1) : grantPageSize;
  const grantPageCount = Math.max(1, Math.ceil(grantTotal / grantEffectiveSize));
  const currentGrantPage = Math.min(grantPage, grantPageCount);
  const grantStart = (currentGrantPage - 1) * grantEffectiveSize;
  const visibleGrants = policy.grants.slice(grantStart, grantStart + grantEffectiveSize);

  const aclRule =
    editing?.kind === "acl" && editing.index !== null ? policy.acls[editing.index] : undefined;
  const sshRule =
    editing?.kind === "ssh" && editing.index !== null ? policy.ssh[editing.index] : undefined;
  const hostName = editing?.kind === "host" ? editing.name : null;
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

  function saveHost(name: string, value: string) {
    const hosts = { ...policy.hosts };
    if (hostName !== null && hostName !== name) {
      delete hosts[hostName];
    }
    hosts[name] = value;
    onChange({ ...policy, hosts });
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

  const hostEntries = Object.entries(policy.hosts).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="flex flex-col gap-8">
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
          supportsCheck={canEditGrants}
          supportsAcceptEnv={canEditSshEnvironment}
          rule={sshRule}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          sources={sources}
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
      {editing?.kind === "host" ? (
        <HostDialog
          existingNames={Object.keys(policy.hosts)}
          isOpen
          name={hostName ?? undefined}
          onSave={saveHost}
          setIsOpen={(open) => {
            if (!open) setEditing(null);
          }}
          value={hostName ? policy.hosts[hostName] : undefined}
        />
      ) : null}

      {only === "acl" ? (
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
              <List.Item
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
              </List.Item>
            ))
          )}
        </Section>
      ) : null}

      {only === "grant" && canEditGrants ? (
        <Section
          description={t("acls.grantsDescription")}
          footer={
            grantTotal > 0 ? (
              <div className="text-muted mt-2 flex flex-wrap items-center gap-2 text-xs">
                <label className="flex items-center gap-1.5">
                  {t("acls.pageSize")}
                  <select
                    aria-label={t("acls.pageSize")}
                    className="bg-surface border-line focus-ring rounded-md border px-2 py-1"
                    onChange={(event) => {
                      const value = event.target.value;
                      setGrantPageSize(value === "all" ? "all" : Number(value));
                      setGrantPage(1);
                    }}
                    value={String(grantPageSize)}
                  >
                    {[10, 20, 50].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                    <option value="all">{t("acls.all")}</option>
                  </select>
                </label>
                <span className="tabular-nums">
                  {t("acls.pageRange", {
                    from: grantStart + 1,
                    to: Math.min(grantStart + grantEffectiveSize, grantTotal),
                    total: grantTotal,
                  })}
                </span>
                <div className="ml-auto flex items-center gap-1">
                  <Button
                    aria-label={t("acls.prevPage")}
                    disabled={currentGrantPage <= 1}
                    onClick={() => setGrantPage(currentGrantPage - 1)}
                    size="sm"
                    type="button"
                  >
                    ‹
                  </Button>
                  <span className="px-1 tabular-nums">
                    {currentGrantPage} / {grantPageCount}
                  </span>
                  <Button
                    aria-label={t("acls.nextPage")}
                    disabled={currentGrantPage >= grantPageCount}
                    onClick={() => setGrantPage(currentGrantPage + 1)}
                    size="sm"
                    type="button"
                  >
                    ›
                  </Button>
                </div>
              </div>
            ) : undefined
          }
          isDisabled={isDisabled}
          onAdd={() => setEditing({ kind: "grant", index: null })}
          title={t("acls.grants")}
        >
          {grantTotal === 0 ? (
            <Empty text={t("acls.noGrants")} />
          ) : (
            visibleGrants.map((entry, offset) => {
              const index = grantStart + offset;
              return (
                <List.Item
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
                </List.Item>
              );
            })
          )}
        </Section>
      ) : null}

      {only === "ssh" ? (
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
              <List.Item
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
              </List.Item>
            ))
          )}
        </Section>
      ) : null}

      {only === "tags" ? (
        <Section
          description={t("acls.hostsDescription")}
          isDisabled={isDisabled}
          onAdd={() => setEditing({ kind: "host", name: null })}
          title={t("acls.hosts")}
        >
          {hostEntries.length === 0 ? (
            <Empty text={t("acls.noHosts")} />
          ) : (
            hostEntries.map(([name, value]) => (
              <List.Item key={name}>
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-sm">{name}</span>
                  <span className="font-mono text-sm opacity-60">{value}</span>
                </div>
                <RowActions
                  isDisabled={isDisabled}
                  onDelete={() => {
                    const hosts = { ...policy.hosts };
                    delete hosts[name];
                    onChange({ ...policy, hosts });
                  }}
                  onEdit={() => setEditing({ kind: "host", name })}
                />
              </List.Item>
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
