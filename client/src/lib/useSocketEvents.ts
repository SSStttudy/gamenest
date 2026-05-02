import { useEffect } from "react";
import type { Socket } from "socket.io-client";
import type { Room, ChatMessage, RoomPlayer, TicTacToeState } from "@gamenest/shared";
import { useAppStore } from "../stores/useAppStore";
import { useLobbyStore } from "../stores/useLobbyStore";
import { useRoomStore } from "../stores/useRoomStore";
import { useGameStore } from "../stores/useGameStore";
import { useTranslation } from "../i18n";

export function useSocketEvents() {
  const socket = useAppStore((s) => s.socket);
  const setOnlineCount = useAppStore((s) => s.setOnlineCount);
  const setView = useAppStore((s) => s.setView);
  const setRooms = useLobbyStore((s) => s.setRooms);
  const setRoom = useRoomStore((s) => s.setRoom);
  const setMyRole = useRoomStore((s) => s.setMyRole);
  const addChatMessage = useRoomStore((s) => s.addChatMessage);
  const setReady = useRoomStore((s) => s.setReady);
  const updatePlayerReady = useRoomStore((s) => s.updatePlayerReady);
  const addPlayer = useRoomStore((s) => s.addPlayer);
  const removePlayer = useRoomStore((s) => s.removePlayer);
  const addToast = useAppStore((s) => s.addToast);
  const { t } = useTranslation();
  const {
    updateGameState,
    setMySymbol,
    setGamePhase,
    setCountdown,
    reset: resetGame,
    setRestartRequested,
    setOpponentRequestedRestart,
  } = useGameStore.getState();

  useEffect(() => {
    if (!socket) return;

    // Lobby
    socket.on("lobby:playerCount", (count: number) => setOnlineCount(count));
    socket.on("lobby:roomList", (rooms: Room[]) => setRooms(rooms as any));

    // Room events
    socket.on("room:created", ({ roomId, room }: { roomId: string; room: Room }) => {
      setRoom(room);
      const myId = socket.id;
      const me = room.players.find((p: RoomPlayer) => p.playerId === myId);
      setMyRole(me?.isSpectator ? "spectator" : "player");
      resetGame();
      setView("room");
    });

    socket.on("room:joined", ({ room, role }: { room: Room; role: "player" | "spectator" }) => {
      setRoom(room);
      setMyRole(role);
      resetGame();
      if (room.status === "playing" && room.gameState) {
        setGamePhase("playing");
        updateGameState(room.gameState);
        const myId = socket.id;
        if (room.gameState.playerX === myId) setMySymbol("X");
        else if (room.gameState.playerO === myId) setMySymbol("O");
        else setMySymbol(null);
      }
      setView("room");
    });

    socket.on("room:playerJoined", ({ player }: { player: RoomPlayer }) => {
      addPlayer(player);
    });

    socket.on("room:left", ({ playerId }: { playerId: string }) => {
      removePlayer(playerId);
    });

    socket.on("room:updated", ({ room }: { room: Room }) => {
      setRoom(room);
      // Update myRole based on new room state
      const myId = socket.id;
      const me = room.players.find((p: RoomPlayer) => p.playerId === myId);
      if (me) {
        setMyRole(me.isSpectator ? "spectator" : "player");
      }
    });

    socket.on("room:error", ({ message }: { message: string }) => {
      addToast(message);
    });

    // Chat
    socket.on("chat:message", (msg: ChatMessage) => {
      addChatMessage(msg);
    });

    // Ready
    socket.on("room:readyChanged", ({ playerId, ready }: { playerId: string; ready: boolean }) => {
      updatePlayerReady(playerId, ready);
      // If it's the current user, also update local ready state
      if (playerId === socket.id) {
        setReady(ready);
      }
    });

    // Game events
    socket.on("game:starting", ({ countdown: seconds }: { countdown: number }) => {
      resetGame();
      setGamePhase("countdown");
      setCountdown(seconds);

      // Decrement countdown locally
      const interval = setInterval(() => {
        const current = useGameStore.getState().countdown;
        if (current <= 1) {
          clearInterval(interval);
        } else {
          setCountdown(current - 1);
        }
      }, 1000);
    });

    socket.on("game:started", ({ gameState }: { gameState: TicTacToeState }) => {
      setGamePhase("playing");
      setRestartRequested(false);
      setOpponentRequestedRestart(false);
      updateGameState(gameState);
      const myId = socket.id;
      if (gameState.playerX === myId) setMySymbol("X");
      else if (gameState.playerO === myId) setMySymbol("O");
      else setMySymbol(null);
    });

    socket.on("game:moved", ({ gameState }: { gameState: TicTacToeState }) => {
      updateGameState(gameState);
    });

    socket.on("game:over", () => {
      setGamePhase("finished");
    });

    socket.on("game:restarted", ({ gameState }: { gameState: TicTacToeState }) => {
      setGamePhase("playing");
      setRestartRequested(false);
      setOpponentRequestedRestart(false);
      updateGameState(gameState);
      const myId = socket.id;
      if (gameState.playerX === myId) setMySymbol("X");
      else if (gameState.playerO === myId) setMySymbol("O");
      else setMySymbol(null);
    });

    // Disconnect/reconnect
    socket.on("room:playerDisconnected", ({ nickname }: { nickname: string }) => {
      addChatMessage({
        id: crypto.randomUUID(),
        senderId: "system",
        senderNickname: "System",
        text: t("system.disconnected", { nickname }),
        timestamp: Date.now(),
        isSystem: true,
      });
    });

    socket.on("room:playerReconnected", ({ nickname }: { nickname: string }) => {
      addChatMessage({
        id: crypto.randomUUID(),
        senderId: "system",
        senderNickname: "System",
        text: t("system.reconnected", { nickname }),
        timestamp: Date.now(),
        isSystem: true,
      });
    });

    socket.on("room:forfeit", ({ reason }: { reason: string }) => {
      setGamePhase("finished");
      addChatMessage({
        id: crypto.randomUUID(),
        senderId: "system",
        senderNickname: "System",
        text: t("system.gameOver", { reason }),
        timestamp: Date.now(),
        isSystem: true,
      });
    });

    return () => {
      socket.removeAllListeners();
    };
  }, [socket]);
}
