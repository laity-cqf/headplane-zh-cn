import { useId } from "react";
import { Form } from "react-router";

import Button from "~/components/button";
import Card from "~/components/card";
import { useI18n } from "~/i18n/provider";
import Shell from "~/routes/auth/login/shell";
import { useNativeValidation } from "~/routes/users/use-native-validation";

interface LinkAccountProps {
  headscaleUsers: { id: string; name: string }[];
}

export default function LinkAccount({ headscaleUsers }: LinkAccountProps) {
  const { t } = useI18n();
  const errorId = useId();
  const validation = useNativeValidation();
  const { invalid, errorMessage, ...validationEvents } = validation.field<HTMLSelectElement>(
    "headscale_user_id",
    "users.validation.headscaleUser",
  );
  return (
    <Shell title={t("users.selfLink.title")} description={t("users.selfLink.description")}>
      <Form method="POST" className="mt-4 flex flex-col gap-3">
        <select
          {...validationEvents}
          aria-invalid={invalid || undefined}
          aria-describedby={errorMessage ? errorId : undefined}
          className="ui-input"
          aria-label={t("users.selfLink.select")}
          name="headscale_user_id"
          required
        >
          <option value="">{t("users.selfLink.select")}</option>
          {headscaleUsers.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
        {errorMessage && (
          <p id={errorId} className="mb-2 text-xs text-red-500 dark:text-red-400">
            {errorMessage}
          </p>
        )}
        <Button className="w-full" type="submit" variant="heavy">
          {t("users.selfLink.submit")}
        </Button>
      </Form>
      <Card.Text className="mt-8 text-center text-xs text-mist-600 dark:text-mist-300">
        {t("users.selfLink.hint")}
      </Card.Text>
    </Shell>
  );
}
