import { MoveList } from "./MoveList.js";
import { GameControls } from "./GameControls.js";

export function GameSidebar() {
  return (
    <div className="flex flex-col h-full p-2 gap-4">
      <section>
        <h3 className="text-sm font-medium text-gray-700 mb-1">Moves</h3>
        <MoveList />
      </section>
      <section>
        <h3 className="text-sm font-medium text-gray-700 mb-1">Actions</h3>
        <GameControls />
      </section>
    </div>
  );
}
