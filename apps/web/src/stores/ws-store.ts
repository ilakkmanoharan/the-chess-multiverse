/**
 * WebSocket connection state and last message.
 */

import { create } from "zustand";
import type { ServerMessage } from "../api/ws-types.js";

interface WsState {
  connected: boolean;
  lastMessage: ServerMessage | null;
  setConnected: (v: boolean) => void;
  setLastMessage: (msg: ServerMessage | null) => void;
}

export const useWsStore = create<WsState>((set) => ({
  connected: false,
  lastMessage: null,
  setConnected: (v) => set({ connected: v }),
  setLastMessage: (msg) => set({ lastMessage: msg }),
}));
