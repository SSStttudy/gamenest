import type { Server, Socket } from "socket.io";
import {
  EVENT_ROOM_CREATE,
  EVENT_ROOM_CREATED,
  EVENT_ROOM_JOIN,
  EVENT_ROOM_JOINED,
  EVENT_ROOM_PLAYER_JOINED,
  EVENT_ROOM_LEAVE,
  EVENT_ROOM_LEFT,
  EVENT_ROOM_UPDATED,
  EVENT_ROOM_ERROR,
  EVENT_ROOM_READY,
  EVENT_ROOM_READY_CHANGED,
  EVENT_CHAT_SEND,
  EVENT_CHAT_MESSAGE,
  EVENT_LOBBY_ROOM_LIST,
  EVENT_LOBBY_PLAYER_COUNT,
  EVENT_GAME_STARTING,
  EVENT_GAME_STARTED,
  EVENT_ROOM_FORFEIT,
  MAX_ROOM_NAME_LENGTH,
  MAX_CHAT_LENGTH,
  READY_COUNTDOWN_MS,
} from "@gamenest/shared";
import { RoomManager } from "../managers/RoomManager";
import { PlayerManager } from "../managers/PlayerManager";
import { GameManager } from "../managers/GameManager";

const readyCountdowns = new Map<string, NodeJS.Timeout>();

export function registerRoomHandlers(io: Server, socket: Socket): void {
  socket.on(EVENT_ROOM_CREATE, ({ name, gameType }) => {
    const trimmedName = (name || "").trim().slice(0, MAX_ROOM_NAME_LENGTH);
    if (!trimmedName) {
      socket.emit(EVENT_ROOM_ERROR, { message: "Room name is required" });
      return;
    }

    const player = PlayerManager.getPlayer(socket.id);
    if (!player) return;

    if (player.currentRoomId) {
      socket.emit(EVENT_ROOM_ERROR, { message: "You are already in a room" });
      return;
    }

    const room = RoomManager.createRoom(trimmedName, gameType || "tic-tac-toe", socket.id, player.nickname);
    socket.join(room.id);
    PlayerManager.setPlayerRoom(socket.id, room.id);

    socket.emit(EVENT_ROOM_CREATED, { roomId: room.id, room });
    io.emit(EVENT_LOBBY_ROOM_LIST, RoomManager.getRoomList());
  });

  socket.on(EVENT_ROOM_JOIN, ({ roomId }) => {
    const player = PlayerManager.getPlayer(socket.id);
    if (!player) return;

    if (player.currentRoomId) {
      socket.emit(EVENT_ROOM_ERROR, { message: "You are already in a room" });
      return;
    }

    const room = RoomManager.getRoom(roomId);
    if (!room) {
      socket.emit(EVENT_ROOM_ERROR, { message: "Room not found" });
      return;
    }

    const result = RoomManager.joinRoom(roomId, socket.id, player.nickname, room.maxPlayers);
    if (!result.success) {
      socket.emit(EVENT_ROOM_ERROR, { message: result.error! });
      return;
    }

    socket.join(roomId);
    PlayerManager.setPlayerRoom(socket.id, roomId);

    const updatedRoom = RoomManager.getRoom(roomId)!;
    socket.emit(EVENT_ROOM_JOINED, { room: updatedRoom, role: result.role });
    socket.to(roomId).emit(EVENT_ROOM_PLAYER_JOINED, {
      player: updatedRoom.players.find((p) => p.playerId === socket.id),
    });

    const sysMsg = RoomManager.addSystemMessage(roomId, `${player.nickname} joined the room`);
    if (sysMsg) socket.to(roomId).emit(EVENT_CHAT_MESSAGE, sysMsg);

    io.emit(EVENT_LOBBY_ROOM_LIST, RoomManager.getRoomList());
  });

  socket.on(EVENT_ROOM_LEAVE, () => {
    handlePlayerLeave(io, socket);
  });

  socket.on(EVENT_ROOM_READY, ({ ready }) => {
    const player = PlayerManager.getPlayer(socket.id);
    if (!player?.currentRoomId) return;

    const room = RoomManager.getRoom(player.currentRoomId);
    if (!room || room.status !== "waiting") return;

    const result = RoomManager.setPlayerReady(player.currentRoomId, socket.id, ready);
    if (!result) return;

    const roomId = player.currentRoomId;
    io.to(roomId).emit(EVENT_ROOM_READY_CHANGED, {
      playerId: socket.id,
      ready,
      allReady: result.allReady,
    });

    if (result.allReady) {
      // Start countdown
      io.to(roomId).emit(EVENT_GAME_STARTING, { countdown: READY_COUNTDOWN_MS / 1000 });

      const timer = setTimeout(() => {
        readyCountdowns.delete(roomId);

        // Double-check room still exists and both still ready
        const currentRoom = RoomManager.getRoom(roomId);
        if (!currentRoom || currentRoom.status !== "waiting") return;

        const activePlayers = currentRoom.players.filter((p) => !p.isSpectator);
        if (activePlayers.length < 2 || !activePlayers.every((p) => p.isReady)) return;

        RoomManager.setRoomStatus(roomId, "playing");
        RoomManager.resetPlayerReady(roomId);

        const game = GameManager.createGame(roomId, activePlayers[0].playerId, activePlayers[1].playerId);
        currentRoom.gameState = game.getState();

        io.to(roomId).emit(EVENT_GAME_STARTED, { gameState: game.getState() });
        io.to(roomId).emit(EVENT_ROOM_UPDATED, { room: currentRoom });
        const startMsg = RoomManager.addSystemMessage(roomId, "Game started!");
        if (startMsg) io.to(roomId).emit(EVENT_CHAT_MESSAGE, startMsg);
      }, READY_COUNTDOWN_MS);

      readyCountdowns.set(roomId, timer);
    } else {
      // Cancel countdown if someone unreadies
      const timer = readyCountdowns.get(roomId);
      if (timer) {
        clearTimeout(timer);
        readyCountdowns.delete(roomId);
      }
    }
  });

  socket.on(EVENT_CHAT_SEND, ({ text }) => {
    const player = PlayerManager.getPlayer(socket.id);
    if (!player?.currentRoomId) return;

    const trimmedText = (text || "").trim().slice(0, MAX_CHAT_LENGTH);
    if (!trimmedText) return;

    const msg = RoomManager.addChatMessage(player.currentRoomId, socket.id, player.nickname, trimmedText);
    if (msg) io.to(player.currentRoomId).emit(EVENT_CHAT_MESSAGE, msg);
  });
}

export function handlePlayerLeave(io: Server, socket: Socket): void {
  const player = PlayerManager.getPlayer(socket.id);
  if (!player?.currentRoomId) return;

  const roomId = player.currentRoomId;
  const room = RoomManager.getRoom(roomId);

  // Cancel any ready countdown
  const timer = readyCountdowns.get(roomId);
  if (timer) {
    clearTimeout(timer);
    readyCountdowns.delete(roomId);
  }

  // Notify room before removing
  socket.to(roomId).emit(EVENT_ROOM_LEFT, { playerId: socket.id, nickname: player.nickname });
  const sysMsg = RoomManager.addSystemMessage(roomId, `${player.nickname} left the room`);
  if (sysMsg) socket.to(roomId).emit(EVENT_CHAT_MESSAGE, sysMsg);

  // Handle game forfeit
  if (room?.status === "playing") {
    const game = GameManager.getGame(roomId);
    if (game && !game.isFinished()) {
      const remaining = room.players.find((p) => p.playerId !== socket.id && !p.isSpectator);
      if (remaining) {
        io.to(roomId).emit(EVENT_ROOM_FORFEIT, {
          winnerId: remaining.playerId,
          reason: `${player.nickname} disconnected`,
        });
        RoomManager.setRoomStatus(roomId, "finished");
        GameManager.removeGame(roomId);
      }
    }
  }

  const result = RoomManager.leaveRoom(roomId, socket.id);
  socket.leave(roomId);
  PlayerManager.setPlayerRoom(socket.id, null);

  if (!result.roomDeleted) {
    const updatedRoom = RoomManager.getRoom(roomId);
    if (updatedRoom) {
      io.to(roomId).emit(EVENT_ROOM_UPDATED, { room: updatedRoom });
    }
  }

  io.emit(EVENT_LOBBY_ROOM_LIST, RoomManager.getRoomList());
  io.emit(EVENT_LOBBY_PLAYER_COUNT, PlayerManager.getPlayerCount());
}
