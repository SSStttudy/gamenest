import type { ChatMessage as ChatMessageType } from "@gamenest/shared";
import styles from "../../styles/room.module.css";

export function ChatMessage({ message }: { message: ChatMessageType }) {
  if (message.isSystem) {
    return <div className={`${styles.chatMsg} ${styles.system}`}>{message.text}</div>;
  }

  return (
    <div className={styles.chatMsg}>
      <span className={styles.sender}>{message.senderNickname}</span>
      {message.text}
    </div>
  );
}
