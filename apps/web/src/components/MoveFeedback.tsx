import { cn } from "../utils/cn.js";

interface MoveFeedbackProps {
  status: "idle" | "sending" | "ok" | "error";
  message?: string;
  className?: string;
}

export function MoveFeedback({ status, message, className }: MoveFeedbackProps) {
  if (status === "idle") return null;
  const text =
    status === "sending"
      ? "Moving..."
      : status === "ok"
        ? "Move applied"
        : message ?? "Move failed";
  const styles =
    status === "sending"
      ? "text-gray-600"
      : status === "ok"
        ? "text-green-600"
        : "text-red-600";

  return (
    <div className={cn("text-sm", styles, className)} role="status">
      {text}
    </div>
  );
}
