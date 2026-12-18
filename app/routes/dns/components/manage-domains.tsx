import { Form } from "react-router";

import Button from "~/components/button";
import Input from "~/components/input";
import { useI18n } from "~/i18n/provider";

import { useNativeValidation } from "../../users/use-native-validation";
interface Props {
  searchDomains: string[];
  isDisabled: boolean;
  magic?: string;
}
export default function ManageDomains({ searchDomains, isDisabled, magic }: Props) {
  const { t } = useI18n(),
    validation = useNativeValidation();
  return (
    <section className="ui-panel">
      <header className="ui-panel-head">
        <div>
          <h2>{t("dns.searchDomains")}</h2>
          <p>{t("dns.searchDescription")}</p>
        </div>
      </header>
      {magic && (
        <div className="ui-row">
          <span className="font-mono">{magic}</span>
          <span className="ui-badge">{t("dns.magic")}</span>
        </div>
      )}
      {searchDomains.map((domain, index) => (
        <div className="ui-row" key={domain}>
          <span className="ui-setting-main font-mono">{domain}</span>
          <Form className="flex gap-1" method="POST">
            <input type="hidden" name="action_id" value="move_domain" />
            <input type="hidden" name="domain" value={domain} />
            <Button
              size="sm"
              name="direction"
              value="up"
              aria-label={t("dns.moveUp", { item: domain })}
              disabled={isDisabled || index === 0}
            >
              ↑
            </Button>
            <Button
              size="sm"
              name="direction"
              value="down"
              aria-label={t("dns.moveDown", { item: domain })}
              disabled={isDisabled || index === searchDomains.length - 1}
            >
              ↓
            </Button>
          </Form>
          <Form method="POST">
            <input type="hidden" name="action_id" value="remove_domain" />
            <input type="hidden" name="domain" value={domain} />
            <Button size="sm" className="text-bad" disabled={isDisabled}>
              {t("common.remove")}
            </Button>
          </Form>
        </div>
      ))}
      {!isDisabled && (
        <Form className="ui-row" method="POST">
          <input type="hidden" name="action_id" value="add_domain" />
          <Input
            {...validation.field("domain", "validation.invalid")}
            label={t("dns.searchDomain")}
            labelHidden
            name="domain"
            placeholder={t("dns.searchDomain")}
            required
          />
          <Button type="submit">{t("common.add")}</Button>
        </Form>
      )}
    </section>
  );
}
