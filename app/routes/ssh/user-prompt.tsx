import { Form } from "react-router";

import Button from "~/components/button";
import Input from "~/components/input";
import SSHFrame from "~/components/ssh-frame";
import { useI18n } from "~/i18n/provider";

import { useNativeValidation } from "../users/use-native-validation";

interface UserPromptProps {
  hostname: string;
  machineId: string;
}

export default function UserPrompt({ hostname, machineId }: UserPromptProps) {
  const { t } = useI18n();
  const validation = useNativeValidation();
  return (
    <SSHFrame hostname={hostname} machineId={machineId} prompt>
      {" "}
      <Form
        method="GET"
        onSubmit={(e) => {
          const formData = new FormData(e.currentTarget);
          const username = formData.get("user");
          if (!username) {
            e.preventDefault();
            return;
          }

          // We have to do a full navigation, since the page needs a full
          // reload to initialize the SSH connection due to us disabling the
          // revalidator.
          const url = new URL(window.location.href);
          url.searchParams.set("user", username.toString());
          window.location.assign(url.toString());
        }}
      >
        <Input
          {...validation.field("user", "validation.required")}
          labelHidden
          type="text"
          label={t("ssh.prompt.username")}
          name="user"
          placeholder={t("ssh.prompt.username")}
          className="mb-2"
          required
        />
        <Button type="submit" variant="heavy" className="w-full">
          {t("ssh.prompt.connect")}
        </Button>
      </Form>
    </SSHFrame>
  );
}
