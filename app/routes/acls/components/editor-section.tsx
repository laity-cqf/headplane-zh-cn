import { Pencil, Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";

import Button from "~/components/button";
import TableList from "~/components/table-list";
import { useI18n } from "~/i18n/provider";

// Chrome shared by the rules and the tags/groups editors.

interface SectionProps {
  title: string;
  description: ReactNode;
  isDisabled: boolean;
  onAdd: () => void;
  children: ReactNode;
}

export function Section({ title, description, isDisabled, onAdd, children }: SectionProps) {
  const { t } = useI18n();
  return (
    <section className="overflow-hidden rounded-xl border border-mist-200 bg-white shadow-sm dark:border-mist-800 dark:bg-mist-900/70">
      <div className="flex items-center justify-between gap-4 border-b border-mist-200 bg-mist-50/80 px-4 py-3 sm:px-5 dark:border-mist-800 dark:bg-mist-900/90">
        <div className="min-w-0">
          <h2 className="font-semibold text-mist-950 dark:text-mist-50">{title}</h2>
          <p className="mt-0.5 max-w-prose text-xs leading-5 text-mist-600 sm:text-sm dark:text-mist-300">
            {description}
          </p>
        </div>
        <Button className="shrink-0" disabled={isDisabled} onClick={onAdd} type="button">
          <Plus className="h-4 w-4" />
          {t("common.add")}
        </Button>
      </div>
      <div className="p-3 sm:p-4">
        <TableList className="overflow-hidden">{children}</TableList>
      </div>
    </section>
  );
}

export function Empty({ text }: { text: string }) {
  return <TableList.Item className="justify-center py-6 text-sm opacity-70">{text}</TableList.Item>;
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
        className="rounded-md p-1"
        disabled={isDisabled}
        onClick={onEdit}
        type="button"
      >
        <Pencil className="h-4 w-4" />
      </Button>
      <Button
        aria-label={t("acls.delete")}
        className="rounded-md p-1"
        disabled={isDisabled}
        onClick={onDelete}
        type="button"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
