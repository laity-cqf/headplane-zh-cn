import { ArrowDown, ArrowUp } from "lucide-react";
import { Form, useNavigation } from "react-router";

import Button from "~/components/button";
import { useI18n } from "~/i18n/provider";

export default function Reorder({
  items,
  item,
  split,
  disabled,
}: {
  items: string[];
  item: string;
  split?: string;
  disabled: boolean;
}) {
  const { t } = useI18n();
  const navigation = useNavigation();
  const index = items.indexOf(item);
  return (
    <Form method="post" className="flex items-center gap-1">
      <input
        type="hidden"
        name="action_id"
        value={split === undefined ? "reorder_domain" : "reorder_ns"}
      />
      <input type="hidden" name="baseline" value={JSON.stringify(items)} />
      <input type="hidden" name="item" value={item} />
      {split !== undefined && <input type="hidden" name="split_name" value={split} />}
      {(["up", "down"] as const).map((direction) => {
        const Icon = direction === "up" ? ArrowUp : ArrowDown;
        return (
          <Button
            type="submit"
            name="direction"
            value={direction}
            key={direction}
            className="rounded-md p-1"
            aria-label={t(direction === "up" ? "features.dns.moveUp" : "features.dns.moveDown", {
              name: item,
            })}
            disabled={
              disabled ||
              navigation.state !== "idle" ||
              (direction === "up" ? index === 0 : index === items.length - 1)
            }
          >
            <Icon className="size-4" />
          </Button>
        );
      })}
    </Form>
  );
}
