import type { CellValue } from "@gamenest/shared";
import styles from "../../../styles/tic-tac-toe.module.css";

interface Props {
  value: CellValue;
  isWinning: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function TicTacToeCell({ value, isWinning, disabled, onClick }: Props) {
  const classNames = [
    styles.cell,
    value === "X" ? styles.x : "",
    value === "O" ? styles.o : "",
    value !== null ? styles.taken : "",
    disabled && value === null ? styles.disabled : "",
    isWinning ? styles.winning : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} onClick={value === null && !disabled ? onClick : undefined}>
      {value ?? ""}
    </div>
  );
}
