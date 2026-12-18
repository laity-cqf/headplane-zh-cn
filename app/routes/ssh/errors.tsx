import { AlertCircle } from "lucide-react";

import Link from "~/components/link";
import { useI18n } from "~/i18n/provider";
import { localizeSSHError } from "~/i18n/ssh";

export { isSSHError, sshErrors } from "~/i18n/ssh";

interface SSHErrorBoundaryProps {
  title: string;
  message: string;
  anchor: string;
  code?: string;
  hostname?: string;
}

const DOCS_BASE = "https://headplane.net/features/ssh";

export function SSHErrorBoundary({ title, message, anchor, ...metadata }: SSHErrorBoundaryProps) {
  const { locale, t } = useI18n();
  const localized = localizeSSHError({ title, message, anchor, ...metadata }, locale);
  return (
    <div className="ui-error-state mx-auto max-w-2xl">
      <AlertCircle className="text-bad size-8" />
      <h2 className="mt-4 font-semibold">{localized.title}</h2>
      <p className="text-muted mt-2 text-sm">{localized.message}</p>
      <Link className="mt-4" to={`${DOCS_BASE}${anchor}`} external styled>
        {t("ssh.docs")}
      </Link>
    </div>
  );
}
