import React from "react";

import Text from "~/components/text";
import Title from "~/components/title";
import cn from "~/utils/cn";

interface Props extends React.HTMLProps<HTMLDivElement> {
  variant?: "raised" | "flat";
}

function Card({ variant = "raised", ...props }: Props) {
  return (
    <div
      {...props}
      className={cn(
        "ui-panel w-full p-[17px]",
        "bg-surface",
        variant === "flat" ? "shadow-sm" : "shadow-md",
        "border border-line",
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}

export default Object.assign(Card, { Title, Text });
