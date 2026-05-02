import { useRoomStore } from "../../stores/useRoomStore";
import styles from "../../styles/room.module.css";

export function ReadyButton() {
  const isReady = useRoomStore((s) => s.isReady);
  const toggleReady = useRoomStore((s) => s.toggleReady);
  const room = useRoomStore((s) => s.currentRoom);
  const myRole = useRoomStore((s) => s.myRole);

  if (!room || myRole !== "player" || room.status !== "waiting") return null;

  return (
    <button
      className={`${styles.readyBtn} ${isReady ? styles.isReady : styles.notReady}`}
      onClick={toggleReady}
    >
      {isReady ? "Cancel Ready" : "Ready Up"}
    </button>
  );
}
