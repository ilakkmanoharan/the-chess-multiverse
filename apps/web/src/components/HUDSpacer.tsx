import { cn } from "../utils/cn.js";

interface HUDSpacerProps {
  className?: string;
}

export function HUDSpacer({ className }: HUDSpacerProps) {
  return <div className={cn("flex-1 min-w-2", className)} aria-hidden />;
}
