import { create } from "zustand";
import type { RoomSummary } from "@gamenest/shared";
import { useAppStore } from "./useAppStore";

interface LobbyState {
  rooms: RoomSummary[];

  setRooms: (rooms: RoomSummary[]) => void;
  requestRoomList: () => void;
  createRoom: (name: string, gameType: string) => void;
  joinRoom: (roomId: string) => void;
}

export const useLobbyStore = create<LobbyState>((set) => ({
  rooms: [],

  setRooms: (rooms) => set({ rooms }),

  requestRoomList: () => {
    const socket = useAppStore.getState().socket;
    socket?.emit("lobby:getRooms");
  },

  createRoom: (name, gameType) => {
    const socket = useAppStore.getState().socket;
    socket?.emit("room:create", { name, gameType });
  },

  joinRoom: (roomId) => {
    const socket = useAppStore.getState().socket;
    socket?.emit("room:join", { roomId });
  },
}));
