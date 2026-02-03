import { useState } from "react";

/**
 * Stub: toggle sound on/off. No audio implementation yet.
 */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      className="px-2 py-1 text-sm border rounded hover:bg-gray-100"
      onClick={() => setOn((v) => !v)}
      aria-label={on ? "Mute sound" : "Unmute sound"}
      title={on ? "Sound on" : "Sound off"}
    >
      {on ? "🔊" : "🔇"}
    </button>
  );
}
