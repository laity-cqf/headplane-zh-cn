import { Check, CircleQuestionMark, Monitor, Moon, Sun } from "lucide-react";
import { unstable_useRoute as useRoute, useLocation, useSubmit } from "react-router";

import Avatar from "~/components/avatar";
import Link from "~/components/link";
import LogoMark from "~/components/logo-mark";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "~/components/menu";
import type { MessageKey } from "~/i18n/messages";
import { useI18n } from "~/i18n/provider";
import type { ColorScheme } from "~/utils/color-scheme";

import { MobileSidebar } from "./sidebar";

export interface HeaderProps {
  user: {
    subject: string;
    name: string;
    email?: string;
    username?: string;
    picture?: string;
  };
  access: {
    ui: boolean;
    machines: boolean;
    dns: boolean;
    users: boolean;
    policy: boolean;
    settings: boolean;
    authKeys: boolean;
  };
  configAvailable: boolean;
}

const colorSchemes = [
  { value: "system", label: "theme.system", icon: Monitor },
  { value: "light", label: "theme.light", icon: Sun },
  { value: "dark", label: "theme.dark", icon: Moon },
] as const satisfies ReadonlyArray<{
  value: ColorScheme;
  label: MessageKey;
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
    <header className="app-header bg-surface text-fg border-line sticky top-0 z-30 border-b">
      <div className="app-topbar flex items-center">
        <MobileSidebar access={access} configAvailable={configAvailable} />
        <div className="flex items-center gap-[9px]">
          <LogoMark />
          <span className="text-[14px] font-semibold tracking-tight">headplane</span>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-x-2">
          <Menu>
            <MenuTrigger className="text-muted hover:bg-hover hover:text-fg size-8 rounded-md">
              <CircleQuestionMark aria-label={t("nav.help")} className="size-4" />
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
            <MenuTrigger className="rounded-full">
              <Avatar
                className="border-accent/20 bg-accent-subtle text-accent"
                name={user.name}
                src={user.picture}
              />
            </MenuTrigger>
            <MenuContent align="end">
              <MenuItem disabled>
                <div className="text-fg">
                  {user.subject === "api_key" ? (
                    <>
                      <p className="font-semibold">{t("nav.apiKey")}</p>
                      <p>{user.name}</p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold">{user.name}</p>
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
