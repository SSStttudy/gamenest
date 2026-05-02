import { create } from "zustand";
import type { Room, RoomPlayer, ChatMessage } from "@gamenest/shared";
import { useAppStore } from "./useAppStore";

interface RoomState {
  currentRoom: Room | null;
  myRole: "player" | "spectator" | null;
  chatMessages: ChatMessage[];
  isReady: boolean;

  setRoom: (room: Room | null) => void;
  setMyRole: (role: "player" | "spectator" | null) => void;
  addChatMessage: (msg: ChatMessage) => void;
  setReady: (ready: boolean) => void;
  updatePlayerReady: (playerId: string, ready: boolean) => void;
  addPlayer: (player: RoomPlayer) => void;
  removePlayer: (playerId: string) => void;
  joinRoom: (roomId: string) => void;
  leaveRoom: () => void;
  toggleReady: () => void;
  sendChat: (text: string) => void;
  reset: () => void;
}

export const useRoomStore = create<RoomState>((set, get) => ({
  currentRoom: null,
  myRole: null,
  chatMessages: [],
  isReady: false,

  setRoom: (room) => {
    if (room) {
      set({ currentRoom: room, chatMessages: room.chat });
    } else {
      set({ currentRoom: null, chatMessages: [] });
    }
  },
  setMyRole: (role) => set({ myRole: role }),
  addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  setReady: (ready) => set({ isReady: ready }),

  updatePlayerReady: (playerId, ready) => {
    set((s) => {
      if (!s.currentRoom) return s;
      return {
        currentRoom: {
          ...s.currentRoom,
          players: s.currentRoom.players.map((p) =>
            p.playerId === playerId ? { ...p, isReady: ready } : p,
          ),
        },
      };
    });
  },

  addPlayer: (player) => {
    set((s) => {
      if (!s.currentRoom) return s;
      if (s.currentRoom.players.some((p) => p.playerId === player.playerId)) return s;
      return {
        currentRoom: {
          ...s.currentRoom,
          players: [...s.currentRoom.players, player],
        },
      };
    });
  },

  removePlayer: (playerId) => {
    set((s) => {
      if (!s.currentRoom) return s;
      return {
        currentRoom: {
          ...s.currentRoom,
          players: s.currentRoom.players.filter((p) => p.playerId !== playerId),
        },
      };
    });
  },

  joinRoom: (roomId) => {
    const socket = useAppStore.getState().socket;
    socket?.emit("room:join", { roomId });
  },

  leaveRoom: () => {
    const socket = useAppStore.getState().socket;
    socket?.emit("room:leave");
    set({ currentRoom: null, myRole: null, chatMessages: [], isReady: false });
    useAppStore.getState().setView("lobby");
  },

  toggleReady: () => {
    const { isReady, currentRoom } = get();
    if (!currentRoom || currentRoom.status !== "waiting") return;
    const socket = useAppStore.getState().socket;
    socket?.emit("room:ready", { ready: !isReady });
    set({ isReady: !isReady });
  },

  sendChat: (text) => {
    const socket = useAppStore.getState().socket;
    socket?.emit("chat:send", { text: text.trim() });
  },

  reset: () => set({ currentRoom: null, myRole: null, chatMessages: [], isReady: false }),
}));
