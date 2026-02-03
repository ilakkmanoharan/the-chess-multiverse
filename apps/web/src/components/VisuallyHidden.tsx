import { cn } from "../utils/cn.js";

interface VisuallyHiddenProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Screen-reader-only content (a11y).
 */
export function VisuallyHidden({ children, className }: VisuallyHiddenProps) {
  return (
    <span
      className={cn(
        "absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0 clip-[rect(0,0,0,0)]",
        className
      )}
    >
      {children}
    </span>
  );
}
