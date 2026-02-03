import { cn } from "../utils/cn.js";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  children: React.ReactNode;
  className?: string;
}

export function IconButton({ children, className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "p-2 rounded hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 outline-none",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
