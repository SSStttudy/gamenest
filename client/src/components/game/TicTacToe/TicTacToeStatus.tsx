import { useGameStore } from "../../../stores/useGameStore";
import { useTranslation } from "../../../i18n";
import styles from "../../../styles/tic-tac-toe.module.css";

export function TicTacToeStatus() {
  const currentTurn = useGameStore((s) => s.currentTurn);
  const mySymbol = useGameStore((s) => s.mySymbol);
  const result = useGameStore((s) => s.result);
  const gamePhase = useGameStore((s) => s.gamePhase);
  const { t } = useTranslation();

  if (gamePhase === "finished") {
    if (!mySymbol) {
      // Spectator
      const winner = result === "draw" ? null : result;
      return (
        <div className={`${styles.status} ${styles.spectator}`}>
          {winner ? t("game.wins", { player: winner }) : t("game.draw")}
        </div>
      );
    }

    if (result === "draw") {
      return <div className={`${styles.status} ${styles.draw}`}>{t("game.draw")}</div>;
    }

    const iWon = result === mySymbol;
    return (
      <div className={`${styles.status} ${iWon ? styles.win : styles.lose}`}>
        {iWon ? t("game.youWin") : t("game.youLose")}
      </div>
    );
  }

  // Playing
  if (!mySymbol) {
    return (
      <div className={`${styles.status} ${styles.spectator}`}>
        {t("game.spectatingTurn", { player: currentTurn })}
      </div>
    );
  }

  const isMyTurn = currentTurn === mySymbol;
  return (
    <div className={`${styles.status} ${isMyTurn ? styles.yourTurn : styles.opponentTurn}`}>
      {isMyTurn ? t("game.yourTurn", { symbol: mySymbol }) : t("game.opponentTurn")}
    </div>
  );
}
