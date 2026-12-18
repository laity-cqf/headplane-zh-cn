import type { HTMLProps } from "react";

import cn from "~/utils/cn";

function List(props: HTMLProps<HTMLDivElement>) {
  return (
    <div {...props} className={cn("ui-list-frame", props.className)}>
      {props.children}
    </div>
  );
}

function Item(props: HTMLProps<HTMLDivElement>) {
  return (
    <div {...props} className={cn("ui-rule-row", "border-b border-line", props.className)}>
      {props.children}
    </div>
  );
}

export default Object.assign(List, { Item });
