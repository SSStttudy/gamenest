import { useLobbyStore } from "../../stores/useLobbyStore";
import { RoomListItem } from "./RoomListItem";
import styles from "../../styles/lobby.module.css";

export function RoomList() {
  const rooms = useLobbyStore((s) => s.rooms);

  if (rooms.length === 0) {
    return <p className={styles.empty}>No rooms available. Create one to start playing!</p>;
  }

  return (
    <table className={styles.roomTable}>
      <thead>
        <tr>
          <th>Room</th>
          <th>Game</th>
          <th>Players</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {rooms.map((room) => (
          <RoomListItem key={room.id} room={room} />
        ))}
      </tbody>
    </table>
  );
}
