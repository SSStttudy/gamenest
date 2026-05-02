import "./styles/global.css";
import { useEffect, useRef } from "react";
import { useAppStore } from "./stores/useAppStore";
import { useSocketEvents } from "./lib/useSocketEvents";
import { createSocket } from "./lib/socket";
import { Layout } from "./components/layout/Layout";
import { NicknameInput } from "./components/lobby/NicknameInput";
import { LobbyPage } from "./components/lobby/LobbyPage";
import { RoomPage } from "./components/room/RoomPage";
import { ToastContainer } from "./components/ui/Toast";

function App() {
  const currentView = useAppStore((s) => s.currentView);
  const socket = useAppStore((s) => s.socket);
  const reconnecting = useRef(false);

  useEffect(() => {
    // Auto-reconnect on refresh if nickname exists in sessionStorage
    const saved = sessionStorage.getItem("gamenest-nickname");
    if (!saved || socket || reconnecting.current) return;
    reconnecting.current = true;

    const s = createSocket(saved);
    s.on("connect", () => {
      useAppStore.getState().setNickname(saved);
      useAppStore.getState().setSocket(s);
      useAppStore.getState().setConnected(true);
      useAppStore.getState().setView("lobby");
      s.emit("lobby:getRooms");
    });
    s.on("connect_error", () => {
      sessionStorage.removeItem("gamenest-nickname");
      reconnecting.current = false;
    });
    s.connect();
  }, []);

  useSocketEvents();

  return (
    <Layout>
      {currentView === "nickname" && <NicknameInput />}
      {currentView === "lobby" && <LobbyPage />}
      {currentView === "room" && <RoomPage />}
      <ToastContainer />
    </Layout>
  );
}

export default App;
