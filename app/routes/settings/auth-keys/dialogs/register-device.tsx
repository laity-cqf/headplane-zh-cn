import { useState } from "react";

import ActionDialog from "~/components/action-dialog";
import Button from "~/components/button";
import CodeBlock from "~/components/code-block";
import Input from "~/components/input";
import Select from "~/components/select";
import { useI18n } from "~/i18n/provider";
import type { User } from "~/types";
import { normalizeRegistrationKey } from "~/utils/register-key";
import { getUserDisplayName, sortUsersByDisplayName } from "~/utils/user";

export interface RegisterDeviceProps {
  server: string;
  users: User[];
  isDisabled?: boolean;
}

export default function RegisterDevice({ server, users, isDisabled }: RegisterDeviceProps) {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ActionDialog
        placement="drawer"
        action="/machines"
        description={t("machines.registerDescription")}
        intent="register"
        onOpenChange={setIsOpen}
        open={isOpen}
        submitLabel={t("machines.register")}
        title={t("machines.registerTitle")}
      >
        <CodeBlock>{`tailscale up --login-server=${server}`}</CodeBlock>
        <Input
          description={t("machines.registrationDescription")}
          label={t("machines.machineKey")}
          name="register_key"
          placeholder="hskey-authreq-XXXXXXXXXXXXXXXXXXXXXXXX"
          required
          validate={(value) =>
            normalizeRegistrationKey(String(value ?? ""))
              ? null
              : t("machines.validation.registrationKey")
          }
        />
        <Select
          items={sortUsersByDisplayName(users).map((user) => ({
            // Headscale resolves the owner by username via GetUserByName.
            value: user.name,
            label: getUserDisplayName(user),
          }))}
          label={t("machines.owner")}
          name="user"
          placeholder={t("machines.selectUser")}
          required
        />
      </ActionDialog>
      <Button disabled={isDisabled} onClick={() => setIsOpen(true)} type="button" variant="primary">
        {t("authKeys.registerDevice")}
      </Button>
    </>
  );
}
