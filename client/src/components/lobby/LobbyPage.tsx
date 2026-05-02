import { useEffect, useState } from "react";
import { useLobbyStore } from "../../stores/useLobbyStore";
import { GameCard } from "./GameCard";
import { RoomList } from "./RoomList";
import { CreateRoomModal } from "./CreateRoomModal";
import { useTranslation } from "../../i18n";
import styles from "../../styles/lobby.module.css";

export function LobbyPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const requestRoomList = useLobbyStore((s) => s.requestRoomList);
  const { t } = useTranslation();

  useEffect(() => {
    requestRoomList();
  }, []);

  return (
    <div className={styles.lobby}>
      <h2 className={styles.sectionTitle}>{t("lobby.games")}</h2>
      <div className={styles.gameCards}>
        <GameCard
          title={t("lobby.tictactoe.title")}
          description={t("lobby.tictactoe.desc")}
          onPlay={() => setShowCreateModal(true)}
        />
      </div>

      <h2 className={styles.sectionTitle}>{t("lobby.rooms")}</h2>
      <RoomList />

      {showCreateModal && <CreateRoomModal onClose={() => setShowCreateModal(false)} />}
    </div>
  );
}
