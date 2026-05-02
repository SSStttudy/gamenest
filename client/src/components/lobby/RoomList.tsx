import { useLobbyStore } from "../../stores/useLobbyStore";
import { RoomListItem } from "./RoomListItem";
import { useTranslation } from "../../i18n";
import styles from "../../styles/lobby.module.css";

export function RoomList() {
  const rooms = useLobbyStore((s) => s.rooms);
  const { t } = useTranslation();

  if (rooms.length === 0) {
    return <p className={styles.empty}>{t("roomList.empty")}</p>;
  }

  return (
    <table className={styles.roomTable}>
      <thead>
        <tr>
          <th>{t("roomList.room")}</th>
          <th>{t("roomList.game")}</th>
          <th>{t("roomList.players")}</th>
          <th>{t("roomList.status")}</th>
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
