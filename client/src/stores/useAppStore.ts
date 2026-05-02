import { create } from "zustand";
import type { Socket } from "socket.io-client";

type View = "nickname" | "lobby" | "room";

interface AppState {
  nickname: string | null;
  socket: Socket | null;
  isConnected: boolean;
  onlineCount: number;
  currentView: View;
  error: string | null;

  setNickname: (name: string) => void;
  setSocket: (socket: Socket) => void;
  setConnected: (connected: boolean) => void;
  setOnlineCount: (count: number) => void;
  setView: (view: View) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  nickname: null,
  socket: null,
  isConnected: false,
  onlineCount: 0,
  currentView: "nickname",
  error: null,

  setNickname: (name) => set({ nickname: name }),
  setSocket: (socket) => set({ socket }),
  setConnected: (connected) => set({ isConnected: connected }),
  setOnlineCount: (count) => set({ onlineCount: count }),
  setView: (view) => set({ currentView: view }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      nickname: null,
      socket: null,
      isConnected: false,
      onlineCount: 0,
      currentView: "nickname",
      error: null,
    }),
}));
