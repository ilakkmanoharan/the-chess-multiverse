import { useCreateGame } from "../../hooks/useCreateGame.js";

export function CreateGameButton() {
  const { createAndJoin, loading, error } = useCreateGame();

  return (
    <div>
      <button
        type="button"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        onClick={() => createAndJoin()}
        disabled={loading}
      >
        {loading ? "Creating..." : "Create game"}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
