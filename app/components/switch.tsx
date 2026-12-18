import { Switch as BaseSwitch } from "@base-ui/react/switch";

import cn from "~/utils/cn";

export interface SwitchProps {
  label: string;
  className?: string;
  switchClassName?: string;
  name?: string;
  disabled?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export default function Switch(props: SwitchProps) {
  return (
    <BaseSwitch.Root
      aria-label={props.label}
      checked={props.checked}
      className={cn(
        "flex h-[19px] w-[34px] p-0.5 shrink-0 rounded-full",
        "bg-line-strong",
        "border border-transparent dark:border-mist-800",
        "data-[checked]:bg-accent",
        "focus-visible:ring-2 focus-visible:ring-indigo-500/40 focus-visible:ring-offset-1 dark:focus-visible:ring-indigo-400/40 dark:focus-visible:ring-offset-mist-900",
        props.disabled && "opacity-50",
        props.className,
      )}
      defaultChecked={props.defaultChecked}
      disabled={props.disabled}
      name={props.name}
      onCheckedChange={props.onCheckedChange}
    >
      <BaseSwitch.Thumb
        className={cn(
          "h-[15px] w-[15px] transform rounded-full",
          "bg-white transition duration-50 ease-in-out",
          "translate-x-0 data-[checked]:translate-x-[15px]",
          props.switchClassName,
        )}
      />
    </BaseSwitch.Root>
  );
}
