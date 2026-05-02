import { useState } from "react";
import { useLobbyStore } from "../../stores/useLobbyStore";
import { useTranslation } from "../../i18n";
import styles from "../../styles/lobby.module.css";

export function CreateRoomModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const createRoom = useLobbyStore((s) => s.createRoom);
  const { t } = useTranslation();

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    createRoom(trimmed, "tic-tac-toe");
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.modalTitle}>{t("createRoom.title")}</h3>
        <input
          className={styles.modalInput}
          type="text"
          placeholder={t("createRoom.placeholder")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          autoFocus
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
        />
        <div className={styles.modalActions}>
          <button className="btn btn-outline" onClick={onClose}>
            {t("createRoom.cancel")}
          </button>
          <button className="btn btn-primary" onClick={handleCreate} disabled={!name.trim()}>
            {t("createRoom.create")}
          </button>
        </div>
      </div>
    </div>
  );
}
