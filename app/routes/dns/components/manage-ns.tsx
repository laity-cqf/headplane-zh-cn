import { Form } from "react-router";

import Button from "~/components/button";
import { useI18n } from "~/i18n/provider";

import AddNS from "../dialogs/add-ns";
interface Props {
  nameservers: Record<string, string[]>;
  overrideLocalDns: boolean;
  isDisabled: boolean;
}
export default function ManageNS({ nameservers, isDisabled }: Props) {
  const { t } = useI18n();
  return (
    <section className="ui-panel">
      <header className="ui-panel-head">
        <div>
          <h2>{t("dns.nameservers")}</h2>
          <p>{t("dns.nameserversDescription")}</p>
        </div>
        <AddNS nameservers={nameservers} isDisabled={isDisabled} />
      </header>
      {Object.entries(nameservers).flatMap(([group, servers]) =>
        servers.map((ns, index) => (
          <div className="ui-row" key={group + ns}>
            <div className="ui-setting-main">
              <span className="font-mono">{ns}</span>{" "}
              <span className="ui-badge">{group === "global" ? t("dns.globalNs") : group}</span>
            </div>
            <Form method="POST" className="flex items-center gap-1">
              <input type="hidden" name="split_name" value={group} />
              <input type="hidden" name="ns" value={ns} />
              <input type="hidden" name="action_id" value="move_ns" />
              <Button
                size="sm"
                name="direction"
                value="up"
                aria-label={t("dns.moveUp", { item: ns })}
                disabled={isDisabled || index === 0}
              >
                ↑
              </Button>
              <Button
                size="sm"
                name="direction"
                value="down"
                aria-label={t("dns.moveDown", { item: ns })}
                disabled={isDisabled || index === servers.length - 1}
              >
                ↓
              </Button>
            </Form>
            <Form method="POST">
              <input type="hidden" name="action_id" value="remove_ns" />
              <input type="hidden" name="ns" value={ns} />
              <input type="hidden" name="split_name" value={group} />
              <Button size="sm" className="text-bad" disabled={isDisabled} type="submit">
                {t("common.remove")}
              </Button>
            </Form>
          </div>
        )),
      )}
      {Object.values(nameservers).every((a) => a.length === 0) && (
        <p className="ui-panel-empty">{t("common.none")}</p>
      )}
    </section>
  );
}
