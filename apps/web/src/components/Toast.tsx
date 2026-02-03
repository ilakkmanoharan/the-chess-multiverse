import { cn } from "../utils/cn.js";

interface ToastProps {
  message: string;
  variant?: "default" | "success" | "error";
  onDismiss?: () => void;
  className?: string;
}

export function Toast({ message, variant = "default", onDismiss, className }: ToastProps) {
  const styles =
    variant === "success"
      ? "bg-green-100 text-green-800 border-green-300"
      : variant === "error"
        ? "bg-red-100 text-red-800 border-red-300"
        : "bg-gray-100 text-gray-800 border-gray-300";

  return (
    <div
      className={cn(
        "px-4 py-2 rounded border shadow-sm flex items-center justify-between gap-2",
        styles,
        className
      )}
      role="alert"
    >
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          className="text-current opacity-70 hover:opacity-100"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}
