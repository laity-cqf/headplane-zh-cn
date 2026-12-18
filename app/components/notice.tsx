import { Info, TriangleAlert, CircleAlert } from "lucide-react";
import type { ReactNode, ReactElement } from "react";

import cn from "~/utils/cn";
export interface NoticeProps {
  children: ReactNode;
  title?: string;
  variant?: "default" | "error" | "warning";
  icon?: ReactElement;
}
export default function Notice({ children, title, variant = "default", icon }: NoticeProps) {
  const Icon = variant === "error" ? CircleAlert : variant === "warning" ? TriangleAlert : Info;
  return (
    <div
      role={variant === "default" ? "status" : "alert"}
      className={cn(
        "ui-callout mb-4 flex items-start gap-2.5 border",
        variant === "error"
          ? "bg-bad-subtle border-bad/20 text-bad"
          : variant === "warning"
            ? "bg-warn-subtle border-warn/20 text-warn"
            : "bg-subtle border-line text-muted",
      )}
    >
      <span className="shrink-0 [&>svg]:size-4">{icon ?? <Icon className="size-4" />}</span>
      <div className="min-w-0">
        {title && <b className="font-semibold">{title}</b>}
        <div>{children}</div>
      </div>
    </div>
  );
}
