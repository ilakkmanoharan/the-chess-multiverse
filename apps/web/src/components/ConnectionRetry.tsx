import { useWsStore } from "../stores/ws-store.js";

export function ConnectionRetry() {
  const connected = useWsStore((s) => s.connected);

  if (connected) return null;
  return (
    <button
      type="button"
      className="px-3 py-1 text-sm border border-amber-500 text-amber-700 rounded hover:bg-amber-50"
      onClick={() => window.location.reload()}
    >
      Retry connection
    </button>
  );
}
