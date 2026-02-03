import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../router/routes.js";
import { joinBoard } from "../../lib/lobby-api.js";

interface JoinGameButtonProps {
  boardId: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function JoinGameButton({
  boardId,
  disabled,
  children = "Join",
}: JoinGameButtonProps) {
  const navigate = useNavigate();

  const handleJoin = () => {
    joinBoard(boardId);
    navigate(ROUTES.GAME);
  };

  return (
    <button
      type="button"
      className="px-3 py-1 text-sm border rounded hover:bg-gray-100 disabled:opacity-50"
      onClick={handleJoin}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
