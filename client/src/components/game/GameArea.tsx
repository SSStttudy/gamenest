import { useGameStore } from "../../stores/useGameStore";
import { useRoomStore } from "../../stores/useRoomStore";
import { TicTacToeGame } from "./TicTacToe/TicTacToeGame";
import styles from "../../styles/room.module.css";

export function GameArea() {
  const gamePhase = useGameStore((s) => s.gamePhase);
  const countdown = useGameStore((s) => s.countdown);
  const room = useRoomStore((s) => s.currentRoom);

  if (gamePhase === "countdown") {
    return (
      <div className={styles.gameArea}>
        <div className={styles.countdown}>{countdown}</div>
        <div className={styles.countdownLabel}>Game starts in...</div>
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
          ? "Waiting for another player to join..."
          : "Both players: click Ready to start!"}
      </div>
    </div>
  );
}
