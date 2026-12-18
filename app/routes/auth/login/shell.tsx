import type React from "react";
import { Form } from "react-router";

import Link from "~/components/link";
import LogoMark from "~/components/logo-mark";
import { Message, useI18n } from "~/i18n/provider";
import cn from "~/utils/cn";

interface Props {
  title: string;
  description?: React.ReactNode;
  isWide?: boolean;
  children?: React.ReactNode;
}

export default function Shell({ title, description, isWide, children }: Props) {
  const { t } = useI18n();
  return (
    <div className="auth-shell">
      <header className="auth-header">
        <span className="flex items-center gap-[9px] text-sm font-semibold tracking-tight">
          <LogoMark />
          headplane
        </span>
      </header>
      <main className="auth-main">
        <div className={cn("auth-card", isWide && "auth-card-wide")}>
          <h1 className="auth-card-title">{title}</h1>
          {description && <p className="text-muted mt-1.5 text-[12.5px]">{description}</p>}
          <div className="mt-3">{children}</div>
        </div>
      </main>
      <footer className="auth-footer">
        <p>{t("shell.description")}</p>
        <span className="flex gap-3">
          <Link className="hover:text-fg" external to="https://headplane.net">
            {t("common.docs")}
          </Link>
          <Link
            className="hover:text-fg"
            external
            to="https://github.com/laity-cqf/headplane-zh-cn"
          >
            GitHub
          </Link>
          <span>{__VERSION__}</span>
        </span>
      </footer>
    </div>
  );
}

export function SignedIn({ name }: { name: string }) {
  const { t } = useI18n();
  return (
    <Form
      action="/logout"
      className="border-line text-muted mt-6 border-t pt-6 text-sm"
      method="POST"
    >
      <Message id="shell.signedIn" values={{ name: <span className="text-fg">{name}</span> }} />{" "}
      <button className="text-accent focus-ring rounded-sm" type="submit">
        {t("common.signOut")}
      </button>
    </Form>
  );
}
