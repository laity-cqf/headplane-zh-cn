import type { ReactNode } from "react";

import cn from "~/utils/cn";

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  suffix?: ReactNode;
  tone?: "ok" | "warn";
  className?: string;
}

export default function StatCard({ label, value, suffix, tone, className }: StatCardProps) {
  return (
    <div className={cn("stat-card", tone && `stat-card-${tone}`, className)}>
      <p className="stat-card-label">{label}</p>
      <p className="stat-card-value">
        {value}
        {suffix && <small>{suffix}</small>}
      </p>
    </div>
  );
}
