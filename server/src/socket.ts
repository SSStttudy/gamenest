import { Server } from "socket.io";
import type { Server as HttpServer } from "http";
import { EVENT_LOBBY_PLAYER_COUNT, EVENT_LOBBY_ROOM_LIST, RECONNECT_TIMEOUT_MS } from "@gamenest/shared";
import { PlayerManager } from "./managers/PlayerManager";
import { RoomManager } from "./managers/RoomManager";
import { GameManager } from "./managers/GameManager";
import { registerLobbyHandlers } from "./handlers/lobbyHandlers";
import { registerRoomHandlers, handlePlayerLeave } from "./handlers/roomHandlers";
import { registerGameHandlers } from "./handlers/gameHandlers";
import { logger } from "./utils/logger";

const disconnectTimers = new Map<string, NodeJS.Timeout>();

export function createSocketServer(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
    },
    connectionStateRecovery: {
      maxDisconnectionDuration: 2 * 60 * 1000,
    },
  });

  io.use((socket, next) => {
    const nickname = socket.handshake.auth.nickname;
    if (!nickname || typeof nickname !== "string" || nickname.trim().length < 1) {
      return next(new Error("Nickname required"));
    }
    socket.data.nickname = nickname.trim().slice(0, 20);
    next();
  });

  io.on("connection", (socket) => {
    logger.info(`Player connected: ${socket.data.nickname} (${socket.id})`);

    if (socket.recovered) {
      const player = PlayerManager.getPlayer(socket.id);
      if (player?.currentRoomId) {
        socket.join(player.currentRoomId);
        socket.to(player.currentRoomId).emit("room:playerReconnected", {
          playerId: socket.id,
          nickname: player.nickname,
        });
        const room = RoomManager.getRoom(player.currentRoomId);
        if (room) socket.emit("room:updated", { room });
        const game = GameManager.getGame(player.currentRoomId);
        if (game) socket.emit("game:moved", { gameState: game.getState() });

        // Cancel disconnect timer
        const timer = disconnectTimers.get(socket.id);
        if (timer) {
          clearTimeout(timer);
          disconnectTimers.delete(socket.id);
        }
      }
    } else {
      PlayerManager.addPlayer(socket.id, socket.data.nickname);
    }

    io.emit(EVENT_LOBBY_PLAYER_COUNT, PlayerManager.getPlayerCount());

    registerLobbyHandlers(io, socket);
    registerRoomHandlers(io, socket);
    registerGameHandlers(io, socket);

    socket.on("disconnect", () => {
      logger.info(`Player disconnected: ${socket.data.nickname} (${socket.id})`);

      const player = PlayerManager.getPlayer(socket.id);
      if (player?.currentRoomId) {
        const room = RoomManager.getRoom(player.currentRoomId);
        if (room?.status === "playing") {
          // Start disconnect timer — forfeit after timeout
          socket.to(player.currentRoomId).emit("room:playerDisconnected", {
            playerId: socket.id,
            nickname: player.nickname,
          });

          const timer = setTimeout(() => {
            disconnectTimers.delete(socket.id);
            handlePlayerLeave(io, socket);
          }, RECONNECT_TIMEOUT_MS);

          disconnectTimers.set(socket.id, timer);
          return; // Don't remove player yet
        }

        handlePlayerLeave(io, socket);
      }

      PlayerManager.removePlayer(socket.id);
      io.emit(EVENT_LOBBY_PLAYER_COUNT, PlayerManager.getPlayerCount());
    });
  });

  // Periodic cleanup: delete empty rooms every 30s
  setInterval(() => {
    let changed = false;
    for (const room of RoomManager.getRoomList()) {
      const fullRoom = RoomManager.getRoom(room.id);
      if (fullRoom && fullRoom.players.length === 0) {
        RoomManager.deleteRoom(room.id);
        changed = true;
      }
    }
    if (changed) io.emit(EVENT_LOBBY_ROOM_LIST, RoomManager.getRoomList());
  }, 30_000);

  return io;
}
