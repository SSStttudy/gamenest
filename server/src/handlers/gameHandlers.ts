import type { Server, Socket } from "socket.io";
import {
  EVENT_GAME_MOVE,
  EVENT_GAME_MOVED,
  EVENT_GAME_OVER,
  EVENT_GAME_RESTART,
  EVENT_GAME_RESTARTED,
  EVENT_ROOM_ERROR,
  EVENT_ROOM_UPDATED,
  EVENT_LOBBY_ROOM_LIST,
  EVENT_CHAT_MESSAGE,
} from "@gamenest/shared";
import { GameManager } from "../managers/GameManager";
import { RoomManager } from "../managers/RoomManager";
import { PlayerManager } from "../managers/PlayerManager";

export function registerGameHandlers(io: Server, socket: Socket): void {
  socket.on(EVENT_GAME_MOVE, ({ cellIndex }) => {
    const player = PlayerManager.getPlayer(socket.id);
    if (!player?.currentRoomId) return;

    const roomId = player.currentRoomId;
    const room = RoomManager.getRoom(roomId);
    if (!room || room.status !== "playing") return;

    const result = GameManager.makeMove(roomId, socket.id, cellIndex);
    if (!result.valid) {
      socket.emit(EVENT_ROOM_ERROR, { message: result.error! });
      return;
    }

    const game = GameManager.getGame(roomId);
    if (!game) return;

    room.gameState = result.state!;
    io.to(roomId).emit(EVENT_GAME_MOVED, { gameState: result.state });

    if (game.isFinished()) {
      RoomManager.setRoomStatus(roomId, "finished");
      const gameResult = game.getResult();
      io.to(roomId).emit(EVENT_GAME_OVER, {
        result: room.gameState!.result,
        winner: gameResult.winner,
        winningLine: room.gameState!.winningLine,
      });
      io.to(roomId).emit(EVENT_ROOM_UPDATED, { room });
      const resultText = gameResult.winner ? `${gameResult.winner} wins!` : "It's a draw!";
      const overMsg = RoomManager.addSystemMessage(roomId, `Game over: ${resultText}`);
      if (overMsg) io.to(roomId).emit(EVENT_CHAT_MESSAGE, overMsg);
    }
  });

  socket.on(EVENT_GAME_RESTART, () => {
    const player = PlayerManager.getPlayer(socket.id);
    if (!player?.currentRoomId) return;

    const roomId = player.currentRoomId;
    const room = RoomManager.getRoom(roomId);
    if (!room || room.status !== "finished") return;

    // Track restart requests using a Set on the room
    const restartRequests = (room as any)._restartRequests as Set<string> | undefined;
    if (!restartRequests) {
      (room as any)._restartRequests = new Set<string>();
    }
    const requests = (room as any)._restartRequests as Set<string>;
    requests.add(socket.id);

    const activePlayers = room.players.filter((p) => !p.isSpectator);
    if (requests.size >= activePlayers.length && activePlayers.length >= 2) {
      // Both agreed — swap sides, loser goes first (or random if draw)
      const oldGame = GameManager.getGame(roomId);
      const oldResult = oldGame?.getResult();
      const swapSides = oldResult?.winner !== null; // swap if someone won

      RoomManager.resetPlayerReady(roomId);
      RoomManager.setRoomStatus(roomId, "playing");

      const newGame = GameManager.resetGame(roomId, swapSides);
      if (newGame) {
        room.gameState = newGame.getState();
        requests.clear();
        io.to(roomId).emit(EVENT_GAME_RESTARTED, { gameState: newGame.getState() });
        io.to(roomId).emit(EVENT_ROOM_UPDATED, { room });
        const restartMsg = RoomManager.addSystemMessage(roomId, "New round started — sides swapped!");
        if (restartMsg) io.to(roomId).emit(EVENT_CHAT_MESSAGE, restartMsg);
      }
    }
  });
}
