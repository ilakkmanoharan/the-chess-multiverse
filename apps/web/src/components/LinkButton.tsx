import { Link } from "react-router-dom";
import { cn } from "../utils/cn.js";

interface LinkButtonProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
}

const variants = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300",
};

export function LinkButton({
  to,
  children,
  className,
  variant = "primary",
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      className={cn(
        "inline-flex items-center justify-center px-4 py-2 rounded font-medium transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
