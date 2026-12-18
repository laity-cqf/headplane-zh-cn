import { Pencil, Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";

import Button from "~/components/button";
import List from "~/components/list";
import { useI18n } from "~/i18n/provider";

// Chrome shared by the rules and the tags/groups editors.

interface SectionProps {
  title: string;
  description: ReactNode;
  isDisabled: boolean;
  onAdd: () => void;
  footer?: ReactNode;
  children: ReactNode;
}

export function Section({ title, description, isDisabled, onAdd, footer, children }: SectionProps) {
  const { t } = useI18n();
  return (
    <section className="ui-panel">
      <div className="ui-panel-head">
        <div>
          <h2 className="text-[13px] font-semibold">{title}</h2>
          <p className="text-muted max-w-prose text-[11.5px]">{description}</p>
        </div>
        <Button className="shrink-0" disabled={isDisabled} onClick={onAdd} type="button">
          <Plus className="size-4" />
          {t("common.add")}
        </Button>
      </div>
      <List>{children}</List>
      {footer}
    </section>
  );
}

export function Empty({ text }: { text: string }) {
  return <List.Item className="justify-center py-6 text-sm opacity-70">{text}</List.Item>;
}

interface RowActionsProps {
  isDisabled: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function RowActions({ isDisabled, onEdit, onDelete }: RowActionsProps) {
  const { t } = useI18n();
  return (
    <div className="flex shrink-0 items-center gap-1">
      <Button
        aria-label={t("acls.edit")}
        disabled={isDisabled}
        onClick={onEdit}
        size="sm"
        type="button"
        variant="icon"
      >
        <Pencil className="h-4 w-4" />
      </Button>
      <Button
        aria-label={t("acls.delete")}
        disabled={isDisabled}
        onClick={onDelete}
        size="sm"
        type="button"
        variant="icon"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
