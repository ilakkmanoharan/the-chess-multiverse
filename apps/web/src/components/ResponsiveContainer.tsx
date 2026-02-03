import { cn } from "../utils/cn.js";

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl";
}

const maxWidthClasses = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
};

export function ResponsiveContainer({
  children,
  className,
  maxWidth = "xl",
}: ResponsiveContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-4", maxWidthClasses[maxWidth], className)}>
      {children}
    </div>
  );
}
