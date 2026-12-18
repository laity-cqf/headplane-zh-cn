import { useSubmit } from "react-router";

import Switch from "~/components/switch";
import { useI18n } from "~/i18n/provider";

import RenameTailnet from "./rename-tailnet";
interface Props {
  name: string;
  magic: boolean;
  override: boolean;
  isDisabled: boolean;
}
export default function General({ name, magic, override, isDisabled }: Props) {
  const { t } = useI18n(),
    submit = useSubmit();
  return (
    <section className="ui-panel">
      <header className="ui-panel-head">
        <div>
          <h2>{t("dns.general")}</h2>
          <p>{t("dns.generalDescription")}</p>
        </div>
      </header>
      <RenameTailnet name={name} isDisabled={isDisabled} />
      <div className="ui-row">
        <div className="ui-setting-main">
          <h3 className="font-semibold">{t("dns.magic")}</h3>
          <p className="text-muted mt-1 text-xs">{t("dns.deviceDomain", { domain: name })}</p>
        </div>
        <Switch
          checked={magic}
          disabled={isDisabled}
          label={t("dns.magic")}
          onCheckedChange={(v) =>
            submit(
              { action_id: "toggle_magic", new_state: v ? "enabled" : "disabled" },
              { method: "POST" },
            )
          }
        />
      </div>
      <div className="ui-row">
        <div className="ui-setting-main">
          <h3 className="font-semibold">{t("dns.override")}</h3>
          <p className="text-muted mt-1 text-xs">{t("dns.overrideDescription")}</p>
        </div>
        <Switch
          checked={override}
          disabled={isDisabled}
          label={t("dns.override")}
          onCheckedChange={(v) =>
            submit({ action_id: "override_dns", override_dns: String(v) }, { method: "POST" })
          }
        />
      </div>
    </section>
  );
}
