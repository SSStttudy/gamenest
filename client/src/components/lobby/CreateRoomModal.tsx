import { useState } from "react";
import { useLobbyStore } from "../../stores/useLobbyStore";
import styles from "../../styles/lobby.module.css";

export function CreateRoomModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const createRoom = useLobbyStore((s) => s.createRoom);

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    createRoom(trimmed, "tic-tac-toe");
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.modalTitle}>Create Room</h3>
        <input
          className={styles.modalInput}
          type="text"
          placeholder="Room name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          autoFocus
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
        />
        <div className={styles.modalActions}>
          <button className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleCreate} disabled={!name.trim()}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
