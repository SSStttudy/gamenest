import type { CellValue } from "@gamenest/shared";
import { TicTacToeCell } from "./TicTacToeCell";
import styles from "../../../styles/tic-tac-toe.module.css";

interface Props {
  board: CellValue[];
  winningLine: number[] | null;
  onCellClick: (index: number) => void;
  disabled: boolean;
}

export function TicTacToeBoard({ board, winningLine, onCellClick, disabled }: Props) {
  return (
    <div className={styles.board}>
      {board.map((value, i) => (
        <TicTacToeCell
          key={i}
          value={value}
          isWinning={winningLine?.includes(i) ?? false}
          disabled={disabled}
          onClick={() => onCellClick(i)}
        />
      ))}
    </div>
  );
}
