import { cn } from "../utils/cn.js";

type Status = "connected" | "disconnected" | "your-turn" | "opponent-turn";

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusStyles: Record<Status, string> = {
  connected: "bg-green-100 text-green-800",
  disconnected: "bg-red-100 text-red-800",
  "your-turn": "bg-blue-100 text-blue-800",
  "opponent-turn": "bg-gray-100 text-gray-800",
};

const statusLabels: Record<Status, string> = {
  connected: "Connected",
  disconnected: "Disconnected",
  "your-turn": "Your turn",
  "opponent-turn": "Opponent's turn",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
        statusStyles[status],
        className
      )}
    >
      {statusLabels[status]}
    </span>
  );
}
