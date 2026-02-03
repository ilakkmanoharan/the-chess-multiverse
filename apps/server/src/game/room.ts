/**
 * Room type and player list (stub).
 */

import type { PlayerId } from "shared";

export interface Room {
  id: string;
  playerIds: Set<PlayerId>;
  createdAt: number;
}

const rooms = new Map<string, Room>();

export function getRoom(roomId: string): Room | undefined {
  return rooms.get(roomId);
}

export function createRoom(roomId: string): Room {
  const room: Room = {
    id: roomId,
    playerIds: new Set(),
    createdAt: Date.now(),
  };
  rooms.set(roomId, room);
  return room;
}

export function addPlayerToRoom(roomId: string, playerId: PlayerId): void {
  const room = rooms.get(roomId) ?? createRoom(roomId);
  room.playerIds.add(playerId);
}

export function removePlayerFromRoom(roomId: string, playerId: PlayerId): void {
  const room = rooms.get(roomId);
  if (room) room.playerIds.delete(playerId);
}
