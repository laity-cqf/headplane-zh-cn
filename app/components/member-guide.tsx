import type { ReactNode } from "react";

import android from "~/assets/android.svg";
import ios from "~/assets/ios.svg";
import macos from "~/assets/macos.svg";
import windows from "~/assets/windows.svg";
import Button from "~/components/button";
import CodeBlock from "~/components/code-block";
import Link from "~/components/link";
import LogoMark from "~/components/logo-mark";
import { useI18n, Message } from "~/i18n/provider";
import Footer from "~/layout/footer";
export default function MemberGuide({
  server,
  standalone,
  children,
}: {
  server: string;
  standalone?: boolean;
  children?: ReactNode;
}) {
  const { t } = useI18n();
  const body = (
    <div className="ui-member-page ui-panel p-[26px]">
      <h1 className="ui-member-title">{t("users.home.title")}</h1>
      <p className="text-muted mt-1 text-[12.5px]">{t("users.home.description")}</p>
      <h2 className="mt-5 mb-3 font-semibold">{t("users.home.install")}</h2>
      <div className="flex flex-wrap gap-2">
        {[
          { name: "macOS", icon: macos, to: "https://tailscale.com/download/mac" },
          { name: "Windows", icon: windows, to: "https://tailscale.com/download/windows" },
          {
            name: "Android",
            icon: android,
            to: "https://play.google.com/store/apps/details?id=com.tailscale.ipn",
          },
          { name: "iOS", icon: ios, to: "https://apps.apple.com/app/tailscale/id1470499037" },
        ].map((d) => (
          <Button
            key={d.name}
            nativeButton={false}
            render={<a href={d.to} target="_blank" rel="noreferrer" />}
            size="sm"
          >
            <img alt="" className="size-4 dark:invert" src={d.icon} />
            {d.name}
          </Button>
        ))}
      </div>
      <div className="mt-4">
        <b className="text-xs">Linux</b>
        <CodeBlock className="mt-2">curl -fsSL https://tailscale.com/install.sh | sh</CodeBlock>
        <Link
          external
          styled
          to="https://github.com/tailscale/tailscale/blob/main/scripts/installer.sh"
        >
          {t("users.home.source")}
        </Link>
      </div>
      <h2 className="mt-5 mb-2 font-semibold">{t("users.home.signIn")}</h2>
      <p className="text-muted mb-2 text-xs">
        <Message
          id="users.home.signInHint"
          values={{ server: <span className="font-mono break-all">{server}</span> }}
        />
      </p>
      <CodeBlock>{`tailscale up --login-server=${server}`}</CodeBlock>
      {children}
    </div>
  );
  return standalone ? (
    <div className="app-shell">
      <header className="app-header border-line bg-surface border-b">
        <div className="app-topbar flex items-center gap-2">
          <LogoMark />
          <b>headplane</b>
        </div>
      </header>
      <main className="app-main">{body}</main>
      <Footer baseUrl={server} isDebug={false} />
    </div>
  ) : (
    body
  );
}
