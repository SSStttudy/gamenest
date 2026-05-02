import { useGameStore } from "../../stores/useGameStore";
import { useRoomStore } from "../../stores/useRoomStore";
import { TicTacToeGame } from "./TicTacToe/TicTacToeGame";
import { useTranslation } from "../../i18n";
import styles from "../../styles/room.module.css";

export function GameArea() {
  const gamePhase = useGameStore((s) => s.gamePhase);
  const countdown = useGameStore((s) => s.countdown);
  const room = useRoomStore((s) => s.currentRoom);
  const { t } = useTranslation();

  if (gamePhase === "countdown") {
    return (
      <div className={styles.gameArea}>
        <div className={styles.countdown}>{countdown}</div>
        <div className={styles.countdownLabel}>{t("game.countdownLabel")}</div>
      </div>
    );
  }

  if (gamePhase === "playing" || gamePhase === "finished") {
    return (
      <div className={styles.gameArea}>
        <TicTacToeGame />
      </div>
    );
  }

  // Idle — waiting
  const playerCount = room?.players.filter((p) => !p.isSpectator).length ?? 0;
  return (
    <div className={styles.gameArea}>
      <div className={styles.waitingText}>
        {playerCount < 2
          ? t("game.waitingJoin")
          : t("game.waitingReady")}
      </div>
    </div>
  );
}
