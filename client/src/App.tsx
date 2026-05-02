import "./styles/global.css";
import { useAppStore } from "./stores/useAppStore";
import { useSocketEvents } from "./lib/useSocketEvents";
import { Layout } from "./components/layout/Layout";
import { NicknameInput } from "./components/lobby/NicknameInput";
import { LobbyPage } from "./components/lobby/LobbyPage";
import { RoomPage } from "./components/room/RoomPage";

function App() {
  const currentView = useAppStore((s) => s.currentView);

  useSocketEvents();

  return (
    <Layout>
      {currentView === "nickname" && <NicknameInput />}
      {currentView === "lobby" && <LobbyPage />}
      {currentView === "room" && <RoomPage />}
    </Layout>
  );
}

export default App;
