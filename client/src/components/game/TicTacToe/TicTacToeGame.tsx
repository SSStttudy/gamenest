import { useGameStore } from "../../../stores/useGameStore";
import { useAppStore } from "../../../stores/useAppStore";
import { TicTacToeBoard } from "./TicTacToeBoard";
import { TicTacToeStatus } from "./TicTacToeStatus";
import styles from "../../../styles/tic-tac-toe.module.css";

export function TicTacToeGame() {
  const board = useGameStore((s) => s.board);
  const gamePhase = useGameStore((s) => s.gamePhase);
  const winningLine = useGameStore((s) => s.winningLine);
  const mySymbol = useGameStore((s) => s.mySymbol);
  const result = useGameStore((s) => s.result);
  const currentTurn = useGameStore((s) => s.currentTurn);
  const makeMove = useGameStore((s) => s.makeMove);
  const requestRestart = useGameStore((s) => s.requestRestart);
  const restartRequested = useGameStore((s) => s.restartRequested);
  const myId = useAppStore((s) => s.socket?.id);
  const myRole = useGameStore((s) => s.mySymbol);

  const isMyTurn = mySymbol === currentTurn;
  const canPlay = gamePhase === "playing" && isMyTurn && myRole !== null;

  const handleCellClick = (index: number) => {
    if (!canPlay || board[index] !== null) return;
    makeMove(index);
  };

  return (
    <>
      <TicTacToeBoard
        board={board}
        winningLine={winningLine}
        onCellClick={handleCellClick}
        disabled={!canPlay}
      />
      <TicTacToeStatus />
      {gamePhase === "finished" && (
        <div className={styles.resultOverlay}>
          {mySymbol ? (
            <>
              <button className={styles.restartBtn} onClick={requestRestart} disabled={restartRequested}>
                {restartRequested ? "Waiting for opponent..." : "Play Again"}
              </button>
              {restartRequested && <p className={styles.waitingOpponent}>Waiting for opponent to agree...</p>}
            </>
          ) : (
            <p className={styles.waitingOpponent}>Spectating — players can request a rematch</p>
          )}
        </div>
      )}
    </>
  );
}
