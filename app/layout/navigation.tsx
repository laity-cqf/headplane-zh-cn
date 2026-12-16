import { Lock, Server, Settings, Users, Globe } from "lucide-react";
import { NavLink } from "react-router";

import { useI18n } from "~/i18n/provider";
import cn from "~/utils/cn";

interface Props {
  access: {
    machines: boolean;
    users: boolean;
    policy: boolean;
    dns: boolean;
    settings: boolean;
  };
  configAvailable: boolean;
}

const items = [
  { to: "/machines", icon: Server, label: "nav.machines", key: "machines" },
  { to: "/users", icon: Users, label: "nav.users", key: "users" },
  { to: "/acls", icon: Lock, label: "nav.policy", key: "policy" },
  { to: "/dns", icon: Globe, label: "nav.dns", key: "dns" },
  { to: "/settings", icon: Settings, label: "nav.settings", key: "settings" },
] as const;

export default function Navigation({ access, configAvailable }: Props) {
  const { t } = useI18n();

  return (
    <nav aria-label={t("nav.navigation")} className="w-full shrink-0 lg:w-60 2xl:w-64">
      <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-2 lg:sticky lg:top-20 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:rounded-xl lg:border lg:border-mist-200 lg:bg-mist-100/70 lg:p-2 lg:pb-2 lg:dark:border-mist-800 lg:dark:bg-mist-900/70">
        {items.map((item) => {
          if (!access[item.key]) return null;
          if ((item.key === "dns" || item.key === "settings") && !configAvailable) return null;

          return (
            <li key={item.to} className="shrink-0 lg:shrink">
              <NavLink
                className={({ isActive }) =>
                  cn(
                    "focus:outline-hidden focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-1",
                    "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                    "hover:bg-white/80 hover:text-mist-950 dark:hover:bg-mist-800 dark:hover:text-white",
                    "dark:focus:ring-indigo-400/40 dark:focus:ring-offset-mist-950",
                    isActive
                      ? "bg-white text-indigo-700 shadow-sm dark:bg-mist-800 dark:text-indigo-300"
                      : "text-mist-600 dark:text-mist-300",
                  )
                }
                prefetch="intent"
                to={item.to}
              >
                <item.icon aria-hidden="true" className="size-4 shrink-0" />
                <span>{t(item.label)}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
