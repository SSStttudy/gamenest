import { create } from "zustand";
import type { Socket } from "socket.io-client";

type View = "nickname" | "lobby" | "room";
export type Locale = "zh" | "en";

interface Toast {
  id: string;
  message: string;
  type: "error" | "success" | "info";
}

interface AppState {
  nickname: string | null;
  socket: Socket | null;
  isConnected: boolean;
  onlineCount: number;
  currentView: View;
  toasts: Toast[];
  locale: Locale;

  setNickname: (name: string) => void;
  setSocket: (socket: Socket) => void;
  setConnected: (connected: boolean) => void;
  setOnlineCount: (count: number) => void;
  setView: (view: View) => void;
  addToast: (message: string, type?: Toast["type"]) => void;
  removeToast: (id: string) => void;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  reset: () => void;
}

const savedLocale = (localStorage.getItem("gamenest-locale") as Locale) || "zh";

export const useAppStore = create<AppState>((set) => ({
  nickname: null,
  socket: null,
  isConnected: false,
  onlineCount: 0,
  currentView: "nickname",
  toasts: [],
  locale: savedLocale,

  setNickname: (name) => set({ nickname: name }),
  setSocket: (socket) => set({ socket }),
  setConnected: (connected) => set({ isConnected: connected }),
  setOnlineCount: (count) => set({ onlineCount: count }),
  setView: (view) => set({ currentView: view }),

  addToast: (message, type = "error") => {
    const id = crypto.randomUUID();
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },

  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  setLocale: (locale) => {
    localStorage.setItem("gamenest-locale", locale);
    set({ locale });
  },

  toggleLocale: () =>
    set((s) => {
      const next = s.locale === "zh" ? "en" : "zh";
      localStorage.setItem("gamenest-locale", next);
      return { locale: next };
    }),

  reset: () =>
    set({
      nickname: null,
      socket: null,
      isConnected: false,
      onlineCount: 0,
      currentView: "nickname",
      toasts: [],
    }),
}));
