import { TurnIndicator } from "./TurnIndicator.js";
import { BoardIdLabel } from "./BoardIdLabel.js";
import { ConnectionStatus } from "./ConnectionStatus.js";
import { ConnectionRetry } from "./ConnectionRetry.js";
import { CapturedPieces } from "./CapturedPieces.js";

export function HUD() {
  return (
    <div className="flex items-center gap-4 p-2 border-b bg-gray-100 flex-wrap">
      <TurnIndicator />
      <BoardIdLabel />
      <ConnectionStatus />
      <ConnectionRetry />
      <CapturedPieces />
    </div>
  );
}
