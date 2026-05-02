import { useState } from "react";
import { useAppStore } from "../../stores/useAppStore";
import { createSocket } from "../../lib/socket";
import styles from "../../styles/lobby.module.css";

export function NicknameInput() {
  const [input, setInput] = useState(() => sessionStorage.getItem("gamenest-nickname") || "");
  const [connecting, setConnecting] = useState(false);
  const setNickname = useAppStore((s) => s.setNickname);
  const setSocket = useAppStore((s) => s.setSocket);
  const setConnected = useAppStore((s) => s.setConnected);
  const setView = useAppStore((s) => s.setView);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || connecting) return;

    setConnecting(true);
    const socket = createSocket(trimmed);

    socket.on("connect", () => {
      sessionStorage.setItem("gamenest-nickname", trimmed);
      setNickname(trimmed);
      setSocket(socket);
      setConnected(true);
      setView("lobby");
      socket.emit("lobby:getRooms");
    });

    socket.on("connect_error", (err) => {
      alert(err.message);
      setConnecting(false);
    });

    socket.connect();
  };

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>GameNest</h1>
        <p className={styles.subtitle}>Enter your nickname to start playing</p>
        <input
          className={styles.input}
          type="text"
          placeholder="Your nickname..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={20}
          autoFocus
        />
        <button className={styles.submitBtn} type="submit" disabled={!input.trim() || connecting}>
          {connecting ? "Connecting..." : "Enter"}
        </button>
      </form>
    </div>
  );
}
