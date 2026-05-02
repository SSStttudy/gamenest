import { useGameStore } from "../../../stores/useGameStore";
import styles from "../../../styles/tic-tac-toe.module.css";

export function TicTacToeStatus() {
  const currentTurn = useGameStore((s) => s.currentTurn);
  const mySymbol = useGameStore((s) => s.mySymbol);
  const result = useGameStore((s) => s.result);
  const gamePhase = useGameStore((s) => s.gamePhase);

  if (gamePhase === "finished") {
    if (!mySymbol) {
      // Spectator
      const winner = result === "draw" ? null : result;
      return (
        <div className={`${styles.status} ${styles.spectator}`}>
          {winner ? `${winner} wins!` : "It's a draw!"}
        </div>
      );
    }

    if (result === "draw") {
      return <div className={`${styles.status} ${styles.draw}`}>It's a draw!</div>;
    }

    const iWon = result === mySymbol;
    return (
      <div className={`${styles.status} ${iWon ? styles.win : styles.lose}`}>
        {iWon ? "You Win!" : "You Lose!"}
      </div>
    );
  }

  // Playing
  if (!mySymbol) {
    return (
      <div className={`${styles.status} ${styles.spectator}`}>
        Watching: {currentTurn}'s turn
      </div>
    );
  }

  const isMyTurn = currentTurn === mySymbol;
  return (
    <div className={`${styles.status} ${isMyTurn ? styles.yourTurn : styles.opponentTurn}`}>
      {isMyTurn ? `Your turn (${mySymbol})` : "Opponent's turn..."}
    </div>
  );
}
