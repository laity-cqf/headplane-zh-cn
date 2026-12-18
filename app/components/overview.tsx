import { Link } from "react-router";

import { useI18n } from "~/i18n/provider";

import PageHeader from "./page-header";
import StatCard from "./stat-card";

export interface OverviewProps {
  healthy: boolean;
  headscaleVersion: string | null;
  online: number;
  offline: number;
  offlineLong: number;
  nodeTotal: number;
  userCount: number | null;
  approvedRoutes: number;
  expiringSoon: number | null;
  canSeeKeys: boolean;
  canSeeUsers: boolean;
  canSeePolicy: boolean;
  canSeeSettings: boolean;
}

function QuickLink({ to, title, description }: { to: string; title: string; description: string }) {
  return (
    <Link className="overview-panel overview-shortcut" to={to}>
      <b>{title}</b>
      <p>{description} →</p>
    </Link>
  );
}

export default function Overview({
  healthy,
  headscaleVersion,
  online,
  offline,
  offlineLong,
  nodeTotal,
  userCount,
  approvedRoutes,
  expiringSoon,
  canSeeKeys,
  canSeeUsers,
  canSeePolicy,
  canSeeSettings,
}: OverviewProps) {
  const { t } = useI18n();
  const onlinePct = nodeTotal > 0 ? Math.round((online / nodeTotal) * 100) : 0;
  const offlinePct = nodeTotal > 0 ? 100 - onlinePct : 0;
  return (
    <div className="overview-page">
      <PageHeader title={t("nav.overview")} description={t("overview.subtitle")} />
      <div className="overview-health">
        <span
          className={healthy ? "overview-dot overview-dot-ok" : "overview-dot overview-dot-warn"}
        />
        <span className={healthy ? "text-ok" : "text-warn"}>
          {healthy
            ? headscaleVersion
              ? t("overview.healthyVersion", { version: headscaleVersion })
              : t("overview.healthy")
            : t("error.connectionTitle")}
        </span>
        <span className="text-muted">
          · {t("overview.nodesOnline", { online, total: nodeTotal })}
        </span>
      </div>
      <div className="overview-grid overview-grid-four overview-statistics">
        <StatCard label={t("overview.onlineNodes")} value={online} suffix={` / ${nodeTotal}`} />
        {canSeeUsers && <StatCard label={t("nav.users")} value={userCount} />}
        <StatCard label={t("overview.approvedRoutes")} value={approvedRoutes} />
        {canSeeKeys && (
          <StatCard
            label={t("overview.expiringSoon")}
            value={expiringSoon ?? "—"}
            tone={expiringSoon === null || expiringSoon > 0 ? "warn" : undefined}
          />
        )}
      </div>
      <div className="overview-grid overview-grid-two">
        <section className="overview-panel">
          <h2>{t("overview.nodeStatus")}</h2>
          <div className="overview-status-row">
            <span className="text-muted">{t("overview.online")}</span>
            <span className="overview-status-track">
              <span className="overview-status-online" style={{ width: `${onlinePct}%` }} />
            </span>
            <span>{online}</span>
          </div>
          <div className="overview-status-row">
            <span className="text-muted">{t("overview.offline")}</span>
            <span className="overview-status-track">
              <span className="overview-status-offline" style={{ width: `${offlinePct}%` }} />
            </span>
            <span>{offline}</span>
          </div>
          <p className="overview-note">{t("overview.nodeStatusNote")}</p>
        </section>
        <section className="overview-panel">
          <h2>{t("overview.needsAttention")}</h2>
          {canSeeKeys && expiringSoon === null && (
            <p className="overview-attention text-warn">{t("overview.keysUnavailable")}</p>
          )}
          {canSeeKeys && expiringSoon !== null && expiringSoon > 0 && (
            <div className="overview-attention overview-attention-divider">
              <span className="overview-dot overview-dot-warn" />
              <span>
                {t("overview.keysExpiring", { count: expiringSoon })}{" "}
                <Link to="/settings/auth-keys">{t("overview.view")}</Link>
              </span>
            </div>
          )}
          {offlineLong > 0 && (
            <div className="overview-attention">
              <span className="overview-dot overview-dot-warn" />
              <span>
                {t("overview.devicesOffline", { count: offlineLong })}{" "}
                <Link to="/machines">{t("overview.view")}</Link>
              </span>
            </div>
          )}
          {healthy && (!canSeeKeys || expiringSoon === 0) && offlineLong === 0 && (
            <p className="overview-attention text-muted">{t("overview.allClear")}</p>
          )}
          <p className="overview-note">{t("overview.attentionNote")}</p>
        </section>
      </div>
      <div className="overview-grid overview-grid-four overview-shortcuts">
        <QuickLink
          to="/machines"
          title={t("nav.machines")}
          description={t("overview.machinesDesc")}
        />
        {canSeeUsers && (
          <QuickLink to="/users" title={t("nav.users")} description={t("overview.usersDesc")} />
        )}
        {canSeePolicy && (
          <QuickLink to="/acls" title={t("nav.policy")} description={t("overview.policyDesc")} />
        )}
        {canSeeSettings && (
          <QuickLink
            to="/settings"
            title={t("nav.settings")}
            description={t("overview.settingsDesc")}
          />
        )}
      </div>
    </div>
  );
}
