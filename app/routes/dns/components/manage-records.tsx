import { Form } from "react-router";

import Button from "~/components/button";
import { useI18n } from "~/i18n/provider";

import AddRecord from "../dialogs/add-record";
interface Props {
  records: { name: string; type: string; value: string }[];
  isDisabled: boolean;
}
export default function ManageRecords({ records, isDisabled }: Props) {
  const { t } = useI18n();
  return (
    <section className="ui-panel">
      <header className="ui-panel-head">
        <h2>{t("dns.records")}</h2>
        <AddRecord records={records} isDisabled={isDisabled} />
      </header>
      {records.length ? (
        records.map((r) => (
          <div className="ui-row" key={r.name + r.type + r.value}>
            <div className="ui-setting-main">
              <b className="font-mono font-medium">{r.name}</b>
              <p className="text-muted mt-1 font-mono text-xs">
                <span className="ui-badge">{r.type}</span> {r.value}
              </p>
            </div>
            <Form method="POST">
              <input type="hidden" name="action_id" value="remove_record" />
              <input type="hidden" name="record_name" value={r.name} />
              <input type="hidden" name="record_type" value={r.type} />
              <input type="hidden" name="record_value" value={r.value} />
              <Button size="sm" className="text-bad" disabled={isDisabled}>
                {t("common.remove")}
              </Button>
            </Form>
          </div>
        ))
      ) : (
        <p className="ui-panel-empty">{t("dns.noRecords")}</p>
      )}
    </section>
  );
}
