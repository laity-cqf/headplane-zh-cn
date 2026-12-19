import Code from "~/components/code";
import Link from "~/components/link";
import Notice from "~/components/notice";
import { Message, useI18n } from "~/i18n/provider";

export default function HeadscaleConfigNotice() {
  const { t } = useI18n();
  return (
    <Notice title={t("features.config.title")}>
      <Message
        id="features.config.setup"
        values={{ setting: <Code>headscale.config_path</Code> }}
      />{" "}
      {t("features.config.write")}{" "}
      <Link external styled to="https://headplane.net/install/docker#network-management">
        {t("common.docs")}
      </Link>
    </Notice>
  );
}
