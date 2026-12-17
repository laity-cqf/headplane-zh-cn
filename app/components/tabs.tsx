import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps, ReactNode } from "react";

import cn from "~/utils/cn";

export interface TabsProps {
  label: string;
  className?: string;
  defaultValue?: string | number;
  value?: string | number;
  onValueChange?: (value: string | number) => void;
  children: ReactNode;
}

function Tabs({ label, className, children, ...props }: TabsProps) {
  return (
    <BaseTabs.Root
      {...props}
      defaultValue={props.defaultValue ?? 0}
      aria-label={label}
      className={cn("flex flex-col", className)}
    >
      {children}
    </BaseTabs.Root>
  );
}

function TabList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <BaseTabs.List
      className={cn(
        "flex w-fit max-w-full flex-wrap items-center gap-0.5 rounded-lg border border-line bg-subtle p-1",
        className,
      )}
    >
      {children}
    </BaseTabs.List>
  );
}

function Tab({
  value,
  children,
  className,
  ...props
}: ComponentProps<typeof BaseTabs.Tab> & { className?: string }) {
  return (
    <BaseTabs.Tab
      value={value}
      {...props}
      className={cn(
        "focus-ring whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium",
        "text-muted hover:bg-hover hover:text-fg",
        "data-[selected]:bg-surface data-[selected]:text-accent data-[selected]:shadow-card",
        className,
      )}
    >
      {children}
    </BaseTabs.Tab>
  );
}

function Panel({
  value,
  children,
  className,
  ...props
}: ComponentProps<typeof BaseTabs.Panel> & { className?: string }) {
  return (
    <BaseTabs.Panel
      value={value}
      {...props}
      className={cn("w-full overflow-clip rounded-lg border border-line bg-surface", className)}
    >
      {children}
    </BaseTabs.Panel>
  );
}

export { Tabs, TabList as TabsList, Tab as TabsTab, Panel as TabsPanel };
