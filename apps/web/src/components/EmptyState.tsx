import { cn } from "../utils/cn.js";

interface EmptyStateProps {
  message: string;
  className?: string;
  action?: React.ReactNode;
}

export function EmptyState({ message, className, action }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-8 px-4 text-gray-500 text-center",
        className
      )}
    >
      <p>{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
