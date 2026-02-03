import { cn } from "../../utils/cn.js";

interface TransitionOverlayProps {
  visible: boolean;
  message?: string;
  className?: string;
}

export function TransitionOverlay({
  visible,
  message = "Entering new dimension...",
  className,
}: TransitionOverlayProps) {
  if (!visible) return null;
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/60 text-white",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <p className="text-lg font-medium">{message}</p>
    </div>
  );
}
