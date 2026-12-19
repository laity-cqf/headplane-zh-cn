import { Lock } from "lucide-react";
import { Form } from "react-router";

import Button from "~/components/button";
import Input from "~/components/input";
import TableList from "~/components/table-list";
import { useI18n } from "~/i18n/provider";
import cn from "~/utils/cn";

import { useNativeValidation } from "../../users/use-native-validation";
import Reorder from "./reorder";

export default function ManageDomains({
  searchDomains,
  isDisabled,
  magic,
}: {
  searchDomains: string[];
  isDisabled: boolean;
  magic?: string;
}) {
  const { t } = useI18n();
  const validation = useNativeValidation();
  return (
    <div className="flex w-full flex-col sm:w-2/3">
      <h1 className="mb-4 text-2xl font-medium">{t("dns.searchDomains")}</h1>
      <p className="mb-4">{t("dns.searchDescription")}</p>
      <TableList>
        {magic && (
          <TableList.Item>
            <div className="flex items-center gap-4">
              <Lock className="size-4" />
              <p className="font-mono text-sm">{magic}</p>
            </div>
          </TableList.Item>
        )}
        {searchDomains.map((domain) => (
          <TableList.Item key={domain}>
            <p className="font-mono text-sm break-all">{domain}</p>
            <div className="flex shrink-0 items-center gap-2">
              <Reorder items={searchDomains} item={domain} disabled={isDisabled} />
              <Form method="post">
                <input name="action_id" type="hidden" value="remove_domain" />
                <input name="domain" type="hidden" value={domain} />
                <Button
                  type="submit"
                  disabled={isDisabled}
                  className="px-2 py-1 text-red-500 dark:text-red-400"
                >
                  {t("common.remove")}
                </Button>
              </Form>
            </div>
          </TableList.Item>
        ))}
        {!isDisabled && (
          <TableList.Item>
            {" "}
            <Form className="flex w-full items-center justify-between" method="POST">
              <input name="action_id" type="hidden" value="add_domain" />
              <Input
                className={cn(
                  "border-none font-mono p-0 text-sm",
                  "rounded-none focus:ring-0 w-full ml-1",
                )}
                {...validation.field("domain", "validation.invalid")}
                required
                label={t("dns.searchDomain")}
                labelHidden
                name="domain"
                placeholder={t("dns.searchDomain")}
                type="text"
              />
              <Button
                className={cn(
                  "shrink-0 whitespace-nowrap px-2 py-1 rounded-md",
                  "text-blue-500 dark:text-blue-400",
                )}
                type="submit"
              >
                {t("common.add")}
              </Button>
            </Form>
          </TableList.Item>
        )}
      </TableList>
    </div>
  );
}
