import { useWsStore } from "../stores/ws-store.js";

export function ConnectionStatus() {
  const connected = useWsStore((s) => s.connected);
  return (
    <span
      className={`text-sm ${connected ? "text-green-600" : "text-red-600"}`}
    >
      {connected ? "Connected" : "Disconnected"}
    </span>
  );
}
