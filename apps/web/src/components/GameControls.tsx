/**
 * Game action buttons: Resign, Offer draw (stub).
 */

export function GameControls() {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        className="px-3 py-1.5 text-sm border border-red-300 rounded hover:bg-red-50 text-red-700"
        disabled
        title="Not implemented"
      >
        Resign
      </button>
      <button
        type="button"
        className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50"
        disabled
        title="Not implemented"
      >
        Offer draw
      </button>
    </div>
  );
}
