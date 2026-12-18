import type { ReactNode } from "react";

import cn from "~/utils/cn";

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  suffix?: ReactNode;
  tone?: "ok" | "warn";
  className?: string;
}

/** Prototype `.stat`: a compact metric card with a coloured top accent. */
export default function StatCard({ label, value, suffix, tone, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-surface border-line relative overflow-hidden rounded-xl border px-4 py-3.5 shadow-sm",
        "before:bg-line-strong before:absolute before:inset-x-0 before:top-0 before:h-[3px]",
        tone === "ok" && "before:bg-ok",
        tone === "warn" && "before:bg-warn",
        className,
      )}
    >
      <p className="text-muted text-[11.5px] font-medium">{label}</p>
      <p
        className={cn(
          "mt-1 text-[27px] leading-none font-semibold tracking-tight",
          tone === "ok" && "text-ok",
          tone === "warn" && "text-warn",
        )}
      >
        {value}
        {suffix && (
          <small className="text-faint ml-1 text-xs font-medium tracking-normal">{suffix}</small>
        )}
      </p>
    </div>
  );
}
