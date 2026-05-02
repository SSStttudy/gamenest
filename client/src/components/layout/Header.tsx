import styles from "../../styles/header.module.css";
import { useAppStore } from "../../stores/useAppStore";
import { useRoomStore } from "../../stores/useRoomStore";

export function Header() {
  const nickname = useAppStore((s) => s.nickname);
  const onlineCount = useAppStore((s) => s.onlineCount);
  const currentView = useAppStore((s) => s.currentView);
  const leaveRoom = useRoomStore((s) => s.leaveRoom);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>GameNest</div>
      <div className={styles.online}>
        <span className={styles.onlineDot} />
        {onlineCount} online
      </div>
      <div className={styles.right}>
        {nickname && <span className={styles.nickname}>{nickname}</span>}
        {currentView === "room" && (
          <button className="btn btn-outline" onClick={leaveRoom}>
            Leave Room
          </button>
        )}
      </div>
    </header>
  );
}
