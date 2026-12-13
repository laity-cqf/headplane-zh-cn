import type { ReactNode } from "react";

import cn from "~/utils/cn";

interface Props {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export default function PageHeader({ title, description, actions, className }: Props) {
  return (
    <div
      className={cn(
        "mb-6 flex min-w-0 flex-col gap-4 border-b border-mist-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-mist-800",
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-mist-950 dark:text-mist-50">
          {title}
        </h1>
        {description ? (
          <div className="mt-1.5 max-w-3xl text-sm leading-6 text-mist-600 dark:text-mist-300">
            {description}
          </div>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
