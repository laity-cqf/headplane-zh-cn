import Button from "~/components/button";
import Dialog, { DialogPanel } from "~/components/dialog";
import Input from "~/components/input";
import Text from "~/components/text";
import Title from "~/components/title";
import { useI18n } from "~/i18n/provider";

import { useNativeValidation } from "../../users/use-native-validation";

interface Props {
  name: string;
  isDisabled: boolean;
}

export default function RenameTailnet({ name, isDisabled }: Props) {
  const { t } = useI18n();
  const validation = useNativeValidation();
  return (
    <div className="ui-row">
      <div className="ui-setting-main">
        <h3 className="font-semibold">{t("dns.tailnetTitle")}</h3>
        <p className="text-muted mt-1 font-mono text-xs">{name}</p>
      </div>{" "}
      <Dialog>
        <Button disabled={isDisabled}>{t("dns.rename")}</Button>
        <DialogPanel isDisabled={isDisabled}>
          <Title>{t("dns.rename")}</Title>
          <Text className="mb-8">{t("dns.renameWarning")}</Text>
          <input name="action_id" type="hidden" value="rename_tailnet" />
          <Input
            {...validation.field("new_name", "validation.invalid")}
            defaultValue={name}
            required
            label={t("dns.tailnetTitle")}
            name="new_name"
            placeholder="ts.net"
          />
        </DialogPanel>
      </Dialog>
    </div>
  );
}
