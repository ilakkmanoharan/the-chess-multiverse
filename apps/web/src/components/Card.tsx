import { cn } from "../utils/cn.js";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export function Card({ children, title, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-white shadow-sm overflow-hidden",
        className
      )}
    >
      {title && (
        <div className="px-4 py-3 border-b bg-gray-50 font-medium">{title}</div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}
