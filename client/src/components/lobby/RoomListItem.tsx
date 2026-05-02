import type { RoomSummary } from "@gamenest/shared";
import { useLobbyStore } from "../../stores/useLobbyStore";
import { useTranslation } from "../../i18n";
import styles from "../../styles/lobby.module.css";

export function RoomListItem({ room }: { room: RoomSummary }) {
  const joinRoom = useLobbyStore((s) => s.joinRoom);
  const { t } = useTranslation();

  const statusKey =
    room.status === "waiting" ? "roomList.waiting" : room.status === "playing" ? "roomList.inGame" : "roomList.finished";
  const statusClass =
    room.status === "waiting" ? "badge-success" : room.status === "playing" ? "badge-warning" : "badge-primary";

  return (
    <tr className={styles.roomRow}>
      <td>{room.name}</td>
      <td>{room.gameType}</td>
      <td>
        {room.playerCount}/{room.maxPlayers}
      </td>
      <td>
        <span className={`badge ${statusClass}`}>{t(statusKey)}</span>
      </td>
      <td>
        <button className={styles.joinBtn} onClick={() => joinRoom(room.id)}>
          {t("roomList.join")}
        </button>
      </td>
    </tr>
  );
}
