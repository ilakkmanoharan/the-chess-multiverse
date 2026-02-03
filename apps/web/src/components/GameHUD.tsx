import { TurnIndicator } from "./TurnIndicator.js";
import { BoardIdLabel } from "./BoardIdLabel.js";
import { ConnectionStatus } from "./ConnectionStatus.js";
import { ConnectionRetry } from "./ConnectionRetry.js";
import { GameTimer } from "./GameTimer.js";
import { CapturedPieces } from "./CapturedPieces.js";
import { HUDSpacer } from "./HUDSpacer.js";

export function GameHUD() {
  return (
    <div className="flex items-center gap-4 p-2 border-b bg-gray-100 flex-wrap">
      <TurnIndicator />
      <BoardIdLabel />
      <ConnectionStatus />
      <ConnectionRetry />
      <HUDSpacer />
      <GameTimer />
      <CapturedPieces />
    </div>
  );
}
