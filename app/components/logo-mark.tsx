import cn from "~/utils/cn";

export default function LogoMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("app-logo", className)}>
      <span />
    </span>
  );
}
