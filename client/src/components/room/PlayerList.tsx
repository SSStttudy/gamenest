import { useRoomStore } from "../../stores/useRoomStore";
import { useAppStore } from "../../stores/useAppStore";
import styles from "../../styles/room.module.css";

export function PlayerList() {
  const room = useRoomStore((s) => s.currentRoom);
  const myId = useAppStore((s) => s.socket?.id);

  if (!room) return null;

  return (
    <div className={styles.playerPanel}>
      <div className={styles.panelTitle}>Players</div>
      {room.players.map((p) => (
        <div key={p.playerId} className={styles.playerItem}>
          <span className={styles.playerName}>
            {p.nickname}
            {p.playerId === myId && " (You)"}
          </span>
          {p.isHost && <span className={styles.hostIcon}>Host</span>}
          {p.isSpectator ? (
            <span className={styles.spectatorBadge}>Watching</span>
          ) : (
            <span className={`${styles.readyBadge} ${p.isReady ? styles.ready : styles.notReady}`}>
              {p.isReady ? "Ready" : "Not Ready"}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
