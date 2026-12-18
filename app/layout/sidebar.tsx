import { Dialog } from "@base-ui/react/dialog";
import {
  Globe,
  KeyRound,
  LayoutDashboard,
  Menu as MenuIcon,
  MonitorSmartphone,
  Route,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, useLocation } from "react-router";

import { useI18n } from "~/i18n/provider";
import cn from "~/utils/cn";

type NavLabel =
  | "nav.overview"
  | "nav.network"
  | "nav.access"
  | "nav.system"
  | "nav.machines"
  | "nav.users"
  | "nav.subnetRoutes"
  | "nav.dns"
  | "nav.policy"
  | "nav.authKeys"
  | "nav.settings";

export interface SidebarAccess {
  ui: boolean;
  machines: boolean;
  dns: boolean;
  users: boolean;
  policy: boolean;
  settings: boolean;
  authKeys: boolean;
}

interface Props {
  access: SidebarAccess;
  configAvailable: boolean;
}

interface NavItem {
  to: string;
  labelKey: NavLabel;
  icon: typeof LayoutDashboard;
  end?: boolean;
}

interface NavGroup {
  labelKey?: NavLabel;
  items: NavItem[];
}

function navigationGroups(access: SidebarAccess, configAvailable: boolean): NavGroup[] {
  const groups: NavGroup[] = [];

  if (access.ui) {
    groups.push({
      labelKey: "nav.overview",
      items: [{ to: "/overview", labelKey: "nav.overview", icon: LayoutDashboard }],
    });
  }

  const network: NavItem[] = [];
  if (access.machines) {
    network.push({ to: "/machines", labelKey: "nav.machines", icon: MonitorSmartphone });
  }
  if (access.users) {
    network.push({ to: "/users", labelKey: "nav.users", icon: Users });
  }
  if (access.machines) {
    network.push({ to: "/subnet-routes", labelKey: "nav.subnetRoutes", icon: Route });
  }
  if (access.dns && configAvailable) {
    network.push({ to: "/dns", labelKey: "nav.dns", icon: Globe });
  }
  if (network.length > 0) {
    groups.push({ labelKey: "nav.network", items: network });
  }

  const security: NavItem[] = [];
  if (access.policy) {
    security.push({ to: "/acls", labelKey: "nav.policy", icon: ShieldCheck });
  }
  if (access.authKeys) {
    security.push({ to: "/settings/auth-keys", labelKey: "nav.authKeys", icon: KeyRound });
  }
  if (security.length > 0) {
    groups.push({ labelKey: "nav.access", items: security });
  }

  if (access.settings && configAvailable) {
    groups.push({
      labelKey: "nav.system",
      items: [{ to: "/settings", labelKey: "nav.settings", icon: Settings, end: false }],
    });
  }

  return groups;
}

function NavList({ access, configAvailable, onNavigate }: Props & { onNavigate?: () => void }) {
  const { t } = useI18n();
  const groups = navigationGroups(access, configAvailable);
  const { pathname } = useLocation();
  return (
    <nav aria-label={t("nav.navigation")} className="app-navigation flex flex-col">
      {groups.map((group) => (
        <div
          key={group.labelKey ?? group.items[0].to}
          className="app-navigation-group flex flex-col"
        >
          {group.labelKey && (
            <p className="app-navigation-heading text-faint text-[10.5px] font-semibold uppercase">
              {t(group.labelKey)}
            </p>
          )}
          {group.items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                className={({ isActive }) =>
                  cn(
                    "app-navigation-link focus-ring relative flex items-center text-[13px] transition-colors",
                    isActive &&
                      !(item.to === "/settings" && pathname.startsWith("/settings/auth-keys"))
                      ? "bg-surface text-accent font-semibold shadow-sm before:bg-accent before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-r-full"
                      : "text-muted hover:bg-hover hover:text-fg",
                  )
                }
                end={item.end}
                key={item.to}
                onClick={onNavigate}
                prefetch="intent"
                to={item.to}
              >
                <Icon aria-hidden className="size-4 shrink-0 opacity-85" />
                <span className="truncate">{t(item.labelKey)}</span>
              </NavLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function Sidebar({ access, configAvailable }: Props) {
  if (!access.ui) return null;
  return (
    <aside className="app-sidebar bg-subtle border-line sticky hidden w-48 shrink-0 self-start overflow-y-auto border-r min-[821px]:block">
      <NavList access={access} configAvailable={configAvailable} />
    </aside>
  );
}

export function MobileSidebar(props: Props) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const { key } = useLocation();
  const [openedAt, setOpenedAt] = useState(key);
  if (!props.access.ui) return null;

  return (
    <Dialog.Root
      open={open && openedAt === key}
      onOpenChange={(next) => {
        setOpenedAt(key);
        setOpen(next);
      }}
    >
      <Dialog.Trigger
        aria-label={t("nav.navigation")}
        className="focus-ring hover:bg-hover grid size-8 shrink-0 place-items-center rounded-md min-[821px]:hidden"
      >
        <MenuIcon aria-hidden className="size-4" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="bg-backdrop fixed inset-0 z-40 min-[821px]:hidden" />
        <Dialog.Popup className="bg-subtle border-line fixed inset-y-0 left-0 z-50 w-64 max-w-[90vw] overflow-y-auto border-r p-3 outline-hidden min-[821px]:hidden">
          <div className="mb-3 flex items-center justify-between gap-3">
            <Dialog.Title className="px-2.5 text-sm font-semibold">
              {t("nav.navigation")}
            </Dialog.Title>
            <Dialog.Close
              aria-label={t("common.close")}
              className="focus-ring hover:bg-hover grid size-8 place-items-center rounded-md"
            >
              <X aria-hidden className="size-4" />
            </Dialog.Close>
          </div>
          <NavList {...props} onNavigate={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
