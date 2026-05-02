import { useRoomStore } from "../../stores/useRoomStore";
import { useAppStore } from "../../stores/useAppStore";
import { useTranslation } from "../../i18n";
import styles from "../../styles/room.module.css";

export function PlayerList() {
  const room = useRoomStore((s) => s.currentRoom);
  const myId = useAppStore((s) => s.socket?.id);
  const { t } = useTranslation();

  if (!room) return null;

  return (
    <div className={styles.playerPanel}>
      <div className={styles.panelTitle}>{t("playerList.title")}</div>
      {room.players.map((p) => (
        <div key={p.playerId} className={styles.playerItem}>
          <span className={styles.playerName}>
            {p.nickname}
            {p.playerId === myId && ` ${t("playerList.you")}`}
          </span>
          {p.isHost && <span className={styles.hostIcon}>{t("playerList.host")}</span>}
          {p.isSpectator ? (
            <span className={styles.spectatorBadge}>{t("playerList.watching")}</span>
          ) : (
            <span className={`${styles.readyBadge} ${p.isReady ? styles.ready : styles.notReady}`}>
              {p.isReady ? t("playerList.ready") : t("playerList.notReady")}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
