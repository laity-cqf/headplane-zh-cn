import { Check, CircleQuestionMark, CircleUser, Monitor, Moon, Sun } from "lucide-react";
import { unstable_useRoute as useRoute, useLocation, useSubmit } from "react-router";

import LanguageSwitch from "~/components/language-switch";
import Link from "~/components/link";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "~/components/menu";
import { useI18n } from "~/i18n/provider";
import logoBg from "~/logo/dark-bg.svg";
import logoDark from "~/logo/dark.svg";
import logoLight from "~/logo/light.svg";
import cn from "~/utils/cn";
import type { ColorScheme } from "~/utils/color-scheme";

import { MobileSidebar, type SidebarAccess } from "./sidebar";

export interface HeaderProps {
  access: SidebarAccess;
  configAvailable: boolean;
  user: {
    subject: string;
    name: string;
    email?: string;
    username?: string;
    picture?: string;
  };
}

const colorSchemes = [
  { value: "system", label: "theme.system", icon: Monitor },
  { value: "light", label: "theme.light", icon: Sun },
  { value: "dark", label: "theme.dark", icon: Moon },
] as const satisfies ReadonlyArray<{
  value: ColorScheme;
  label: "theme.system" | "theme.light" | "theme.dark";
  icon: typeof Monitor;
}>;

export default function Header({ user, access, configAvailable }: HeaderProps) {
  const { t } = useI18n();
  const submit = useSubmit();
  const rootRoute = useRoute("root");
  const currentColorScheme: ColorScheme = rootRoute?.loaderData?.colorScheme ?? "system";
  // useLocation returns the path with the basename already stripped, which is
  // what `redirect()` expects — react-router re-applies the basename when
  // following the redirect on the client.
  const location = useLocation();
  const returnTo = location.pathname + location.search;

  return (
    <header className={cn("bg-surface text-fg border-line sticky top-0 z-30 border-b")}>
      <div className="flex h-13 w-full items-center gap-3 px-4 sm:px-6">
        <MobileSidebar access={access} configAvailable={configAvailable} />
        <div className="flex min-w-0 items-center gap-3">
          <picture className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mist-900 dark:bg-mist-100">
            <source srcSet={logoLight} media="(prefers-color-scheme: dark)" />
            <source srcSet={logoDark} media="(prefers-color-scheme: light)" />
            <img className="size-6" src={logoBg} alt={t("nav.logo")} />
          </picture>
          <span className="truncate text-sm font-semibold tracking-tight text-mist-950 dark:text-mist-50">
            headplane
          </span>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitch compact />
          <Menu>
            <MenuTrigger aria-label={t("nav.help")} className="size-8 rounded-full p-1">
              <CircleQuestionMark className="w-5" />
            </MenuTrigger>
            <MenuContent align="end">
              <MenuItem>
                <Link external to="https://headplane.net">
                  {t("common.docs")}
                </Link>
              </MenuItem>
              <MenuItem>
                <Link external to="https://headscale.net">
                  Headscale
                </Link>
              </MenuItem>
              <MenuItem>
                <Link external to="https://tailscale.com/download">
                  {t("nav.download")}
                </Link>
              </MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger aria-label={user.name} className="size-8 overflow-hidden rounded-full">
              {user.picture ? (
                <img alt={user.name} className="size-8" src={user.picture} />
              ) : (
                <CircleUser className="size-8" />
              )}
            </MenuTrigger>
            <MenuContent align="end">
              <MenuItem disabled>
                <div className="text-mist-900 dark:text-mist-50">
                  {user.subject === "api_key" ? (
                    <>
                      <p className="font-bold">{t("nav.apiKey")}</p>
                      <p>{user.name}</p>
                    </>
                  ) : (
                    <>
                      <p className="font-bold">{user.name}</p>
                      {user.email && <p>{user.email}</p>}
                    </>
                  )}
                </div>
              </MenuItem>
              <MenuSeparator />
              {colorSchemes.map(({ value, label, icon: Icon }) => (
                <MenuItem
                  key={value}
                  onClick={() =>
                    submit(
                      { colorScheme: value, returnTo },
                      { action: "/api/color-scheme", method: "POST" },
                    )
                  }
                >
                  <div className="flex items-center gap-x-2">
                    <Icon className="size-4" />
                    <span className="flex-1">{t(label)}</span>
                    {currentColorScheme === value && <Check className="size-4" />}
                  </div>
                </MenuItem>
              ))}
              <MenuSeparator />
              <MenuItem
                variant="danger"
                onClick={() => submit({}, { action: "/logout", method: "POST" })}
              >
                {t("nav.logout")}
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>
      </div>
    </header>
  );
}
