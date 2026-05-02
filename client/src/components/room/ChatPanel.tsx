import { useRef, useState } from "react";
import { useRoomStore } from "../../stores/useRoomStore";
import { ChatMessage } from "./ChatMessage";
import { useTranslation } from "../../i18n";
import styles from "../../styles/room.module.css";

export function ChatPanel() {
  const [text, setText] = useState("");
  const messages = useRoomStore((s) => s.chatMessages);
  const sendChat = useRoomStore((s) => s.sendChat);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendChat(trimmed);
    setText("");
  };

  return (
    <div className={styles.chatPanel}>
      <div className={styles.panelTitle}>{t("chat.title")}</div>
      <div className={styles.chatMessages}>
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className={styles.chatInput}>
        <input
          type="text"
          placeholder={t("chat.placeholder")}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={500}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>{t("chat.send")}</button>
      </div>
    </div>
  );
}
