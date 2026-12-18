import { Info } from "lucide-react";
import type React from "react";

import Button, { type ButtonProps } from "~/components/button";
import Tooltip from "~/components/tooltip";
import { useI18n } from "~/i18n/provider";
import cn from "~/utils/cn";

interface Props {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}

// Splits into two columns by its own width rather than the viewport, so it
// also fits beside the settings nav.
export default function Section({ title, description, action, children }: Props) {
  return (
    <section className="ui-panel ui-section">
      <header className="ui-panel-head">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {action}
      </header>
      <div className="ui-section-content">{children}</div>
    </section>
  );
}

// Quiet until hovered, since it repeats on every row.
export function RemoveButton({ className, children, ...props }: ButtonProps) {
  const { t } = useI18n();
  return (
    <Button
      {...props}
      className={cn("hover:bg-bad-subtle hover:text-bad", className)}
      size="sm"
      variant="ghost"
    >
      {children ?? t("common.remove")}
    </Button>
  );
}

// Lists bleed into the gutter like Section so their edges line up.
const listClass = "ui-list";
const rowClass = "ui-row";

interface RowProps {
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function RowList({ children }: { children: React.ReactNode }) {
  return <ul className={listClass}>{children}</ul>;
}

export function Row({ action, className, children }: RowProps) {
  return (
    <li className={cn(rowClass, className)}>
      <div className="min-w-0 flex-1">{children}</div>
      {action}
    </li>
  );
}

interface SettingRowProps {
  label: string;
  tooltip?: React.ReactNode;
  action?: React.ReactNode;
  // Top-aligns the label for values that span several lines.
  isMultiline?: boolean;
  children?: React.ReactNode;
}

export function SettingList({ children }: { children: React.ReactNode }) {
  return <dl className={listClass}>{children}</dl>;
}

export function SettingRow({ label, tooltip, action, isMultiline, children }: SettingRowProps) {
  return (
    <div className={cn("ui-row group/setting", isMultiline && "items-start")}>
      <div className="ui-setting-main">
        <dt>
          {label}
          {tooltip && (
            <Tooltip content={tooltip}>
              <Info className="size-3.5 opacity-40" />
            </Tooltip>
          )}
        </dt>
        <dd>{children}</dd>
      </div>
      {action}
    </div>
  );
}
