import React from "react";

import cn from "~/utils/cn";

function Card(props: React.HTMLProps<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "ui-panel w-full p-[17px]",
        "bg-surface",
        "border border-line",
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}

export default Card;
