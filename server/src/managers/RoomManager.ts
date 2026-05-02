import type {
  Room,
  RoomPlayer,
  RoomSummary,
  RoomStatus,
  ChatMessage,
  JoinResult,
  LeaveResult,
  ReadyResult,
} from "@gamenest/shared";
import { generateId } from "../utils/generateId";

class RoomManagerClass {
  private rooms = new Map<string, Room>();

  createRoom(name: string, gameType: string, creatorId: string, creatorNickname: string): Room {
    const room: Room = {
      id: generateId(),
      name,
      gameType,
      status: "waiting",
      players: [
        {
          playerId: creatorId,
          nickname: creatorNickname,
          isReady: false,
          isHost: true,
          isSpectator: false,
        },
      ],
      chat: [],
      gameState: null,
      maxPlayers: 2,
      createdAt: Date.now(),
    };
    this.rooms.set(room.id, room);
    return room;
  }

  joinRoom(roomId: string, playerId: string, nickname: string, maxPlayers: number): JoinResult {
    const room = this.rooms.get(roomId);
    if (!room) return { success: false, error: "Room not found" };

    const activePlayers = room.players.filter((p) => !p.isSpectator);
    const isSpectator = activePlayers.length >= maxPlayers;

    if (isSpectator && room.players.length >= 10) {
      return { success: false, error: "Room is full" };
    }

    room.players.push({
      playerId,
      nickname,
      isReady: false,
      isHost: false,
      isSpectator,
    });

    return { success: true, role: isSpectator ? "spectator" : "player" };
  }

  leaveRoom(roomId: string, playerId: string): LeaveResult {
    const room = this.rooms.get(roomId);
    if (!room) return { roomDeleted: true, wasInGame: false };

    const wasInGame = room.status === "playing";
    room.players = room.players.filter((p) => p.playerId !== playerId);

    if (room.players.length === 0) {
      this.rooms.delete(roomId);
      return { roomDeleted: true, wasInGame };
    }

    // If host left, assign new host
    if (!room.players.some((p) => p.isHost)) {
      const newHost = room.players.find((p) => !p.isSpectator) || room.players[0];
      newHost.isHost = true;
    }

    const remainingPlayer = room.players.find((p) => !p.isSpectator);
    return { roomDeleted: false, wasInGame, remainingPlayerId: remainingPlayer?.playerId };
  }

  getRoom(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }

  getRoomList(): RoomSummary[] {
    return Array.from(this.rooms.values()).map((r) => ({
      id: r.id,
      name: r.name,
      gameType: r.gameType,
      playerCount: r.players.filter((p) => !p.isSpectator).length,
      maxPlayers: r.maxPlayers,
      status: r.status,
    }));
  }

  getRoomByPlayerId(playerId: string): Room | undefined {
    return Array.from(this.rooms.values()).find((r) => r.players.some((p) => p.playerId === playerId));
  }

  setPlayerReady(roomId: string, playerId: string, ready: boolean): ReadyResult | null {
    const room = this.rooms.get(roomId);
    if (!room) return null;

    const player = room.players.find((p) => p.playerId === playerId && !p.isSpectator);
    if (!player) return null;

    player.isReady = ready;

    const activePlayers = room.players.filter((p) => !p.isSpectator);
    const readyCount = activePlayers.filter((p) => p.isReady).length;

    return {
      allReady: readyCount === activePlayers.length && activePlayers.length >= 2,
      playerCount: activePlayers.length,
      readyCount,
    };
  }

  addChatMessage(roomId: string, senderId: string, senderNickname: string, text: string): ChatMessage | null {
    const room = this.rooms.get(roomId);
    if (!room) return null;

    const msg: ChatMessage = {
      id: generateId(),
      senderId,
      senderNickname,
      text,
      timestamp: Date.now(),
      isSystem: false,
    };
    room.chat.push(msg);
    return msg;
  }

  addSystemMessage(roomId: string, text: string): ChatMessage | null {
    const room = this.rooms.get(roomId);
    if (!room) return null;

    const msg: ChatMessage = {
      id: generateId(),
      senderId: "system",
      senderNickname: "System",
      text,
      timestamp: Date.now(),
      isSystem: true,
    };
    room.chat.push(msg);
    return msg;
  }

  setRoomStatus(roomId: string, status: RoomStatus): void {
    const room = this.rooms.get(roomId);
    if (room) room.status = status;
  }

  resetPlayerReady(roomId: string): void {
    const room = this.rooms.get(roomId);
    if (room) room.players.forEach((p) => (p.isReady = false));
  }

  deleteRoom(roomId: string): void {
    this.rooms.delete(roomId);
  }
}

export const RoomManager = new RoomManagerClass();
