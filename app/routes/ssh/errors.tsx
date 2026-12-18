import { Link as RouterLink } from "react-router";

import Button from "~/components/button";
import { useI18n } from "~/i18n/provider";
import { localizeSSHError, type SSHErrorDetails } from "~/i18n/ssh";

export { isSSHError, sshErrors } from "~/i18n/ssh";

export const SSH_DOCS_URL = "https://headplane.net/features/ssh";

export function SSHError(error: SSHErrorDetails) {
  const { locale, t } = useI18n();
  const { title, message, anchor } = localizeSSHError(error, locale);
  return (
    <div className="ui-error-state mx-auto max-w-2xl">
      <h2 className="font-semibold">{title}</h2>
      <p className="text-muted mt-2 text-sm">{message}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Button
          nativeButton={false}
          render={<a href={`${SSH_DOCS_URL}${anchor}`} rel="noreferrer" target="_blank" />}
          variant="primary"
        >
          {t("ssh.docs")}
        </Button>
        <Button nativeButton={false} render={<RouterLink reloadDocument to="/" />}>
          {t("ssh.return")}
        </Button>
      </div>
    </div>
  );
}
