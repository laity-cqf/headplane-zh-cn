import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";

import Button from "~/components/button";
import PageHeader from "~/components/page-header";
import { useI18n } from "~/i18n/provider";
interface Props {
  hostname: string;
  machineId: string;
  username?: string;
  address?: string;
  status?: ReactNode;
  children: ReactNode;
  prompt?: boolean;
}
export default function SSHFrame({
  hostname,
  machineId,
  username,
  address,
  status,
  children,
  prompt,
}: Props) {
  const { t } = useI18n();
  return (
    <div className="ui-ssh-page">
      <main className="ui-ssh-content">
        <PageHeader
          actions={
            <Button nativeButton={false} render={<RouterLink to={`/machines/${machineId}`} />}>
              ← {t("machines.machine")}
            </Button>
          }
          title={t("nav.ssh")}
          description={t("ssh.prompt.description")}
        />
        <div className="ui-ssh-grid">
          <section className="ui-terminal">
            <div className="ui-terminal-header">
              <span className="size-2 rounded-full bg-red-400" />
              <span className="size-2 rounded-full bg-amber-400" />
              <span className="mr-2 size-2 rounded-full bg-green-400" />
              {username ? username + "@" : ""}
              {hostname}
            </div>
            {prompt ? (
              <div className="ui-terminal-idle">
                <p>{t("ssh.prompt.title", { hostname })}</p>
                <p>{t("ssh.prompt.description")}</p>
              </div>
            ) : (
              children
            )}
          </section>
          <aside>
            <section className="ui-panel">
              <header className="ui-panel-head">
                <h2>{t("ssh.prompt.title", { hostname })}</h2>
              </header>
              <div className="ui-panel-body text-xs">
                {prompt ? (
                  children
                ) : (
                  <>
                    <p className="font-mono break-all">{address ?? hostname}</p>
                    {username && (
                      <p className="mt-3">
                        {t("ssh.prompt.username")} · {username}
                      </p>
                    )}
                    {status && <p className="text-muted mt-3">{status}</p>}
                    <p className="text-muted mt-4">{t("ssh.prompt.description")}</p>
                    <Button className="mt-4" onClick={() => window.location.reload()} size="sm">
                      {t("ssh.retry")}
                    </Button>
                  </>
                )}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
