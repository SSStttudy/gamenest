import { useRoomStore } from "../../stores/useRoomStore";
import { useTranslation } from "../../i18n";
import styles from "../../styles/room.module.css";

export function ReadyButton() {
  const isReady = useRoomStore((s) => s.isReady);
  const toggleReady = useRoomStore((s) => s.toggleReady);
  const room = useRoomStore((s) => s.currentRoom);
  const myRole = useRoomStore((s) => s.myRole);
  const { t } = useTranslation();

  if (!room || myRole !== "player" || room.status !== "waiting") return null;

  return (
    <button
      className={`${styles.readyBtn} ${isReady ? styles.isReady : styles.notReady}`}
      onClick={toggleReady}
    >
      {isReady ? t("ready.cancel") : t("ready.start")}
    </button>
  );
}
