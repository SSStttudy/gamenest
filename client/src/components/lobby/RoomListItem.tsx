import type { RoomSummary } from "@gamenest/shared";
import { useLobbyStore } from "../../stores/useLobbyStore";
import styles from "../../styles/lobby.module.css";

export function RoomListItem({ room }: { room: RoomSummary }) {
  const joinRoom = useLobbyStore((s) => s.joinRoom);

  const statusLabel =
    room.status === "waiting" ? "Waiting" : room.status === "playing" ? "In Game" : "Finished";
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
        <span className={`badge ${statusClass}`}>{statusLabel}</span>
      </td>
      <td>
        <button className={styles.joinBtn} onClick={() => joinRoom(room.id)}>
          Join
        </button>
      </td>
    </tr>
  );
}
