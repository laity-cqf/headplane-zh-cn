import { useState } from "react";

import Button from "~/components/button";
import { useI18n } from "~/i18n/provider";
import { RegisterMachineDialog } from "~/routes/machines/dialogs/new";
import type { User } from "~/types";
export default function RegisterDevice({
  server,
  users,
  isDisabled,
}: {
  server: string;
  users: User[];
  isDisabled?: boolean;
}) {
  const { t } = useI18n(),
    [open, setOpen] = useState(false);
  return (
    <>
      <RegisterMachineDialog server={server} users={users} open={open} onOpenChange={setOpen} />
      <Button disabled={isDisabled} variant="primary" onClick={() => setOpen(true)}>
        {t("machines.add")}
      </Button>
    </>
  );
}
