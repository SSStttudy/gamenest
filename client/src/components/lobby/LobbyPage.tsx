import { useEffect, useState } from "react";
import { useLobbyStore } from "../../stores/useLobbyStore";
import { GameCard } from "./GameCard";
import { RoomList } from "./RoomList";
import { CreateRoomModal } from "./CreateRoomModal";
import styles from "../../styles/lobby.module.css";

export function LobbyPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const requestRoomList = useLobbyStore((s) => s.requestRoomList);

  useEffect(() => {
    requestRoomList();
  }, []);

  return (
    <div className={styles.lobby}>
      <h2 className={styles.sectionTitle}>Games</h2>
      <div className={styles.gameCards}>
        <GameCard
          title="Tic-Tac-Toe"
          description="Classic 2-player strategy game. Get three in a row to win!"
          onPlay={() => setShowCreateModal(true)}
        />
      </div>

      <h2 className={styles.sectionTitle}>Rooms</h2>
      <RoomList />

      {showCreateModal && <CreateRoomModal onClose={() => setShowCreateModal(false)} />}
    </div>
  );
}
