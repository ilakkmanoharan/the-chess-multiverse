export const LOBBY_BOARD_STATUS = ["open", "full"] as const;
export type LobbyBoardStatus = (typeof LOBBY_BOARD_STATUS)[number];
