import type { CellValue, MoveResult, TicTacToeState } from "@gamenest/shared";

const WIN_LINES: [number, number, number][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export class TicTacToe {
  private board: CellValue[] = Array(9).fill(null);
  private currentTurn: "X" | "O" = "X";
  private result: "X" | "O" | "draw" | null = null;
  private winningLine: number[] | null = null;
  private moveCount = 0;

  constructor(
    private playerX: string,
    private playerO: string,
  ) {}

  makeMove(playerId: string, cellIndex: number): MoveResult {
    if (this.result) return { valid: false, error: "Game is over" };

    const expectedPlayer = this.currentTurn === "X" ? this.playerX : this.playerO;
    if (playerId !== expectedPlayer) return { valid: false, error: "Not your turn" };

    if (cellIndex < 0 || cellIndex > 8) return { valid: false, error: "Invalid cell" };
    if (this.board[cellIndex] !== null) return { valid: false, error: "Cell is taken" };

    this.board[cellIndex] = this.currentTurn;
    this.moveCount++;

    const win = this.checkWin();
    if (win) {
      this.result = this.currentTurn;
      this.winningLine = win;
      return { valid: true, state: this.getState() };
    }

    if (this.moveCount === 9) {
      this.result = "draw";
      return { valid: true, state: this.getState() };
    }

    this.currentTurn = this.currentTurn === "X" ? "O" : "X";
    return { valid: true, state: this.getState() };
  }

  private checkWin(): number[] | null {
    for (const [a, b, c] of WIN_LINES) {
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        return [a, b, c];
      }
    }
    return null;
  }

  isFinished(): boolean {
    return this.result !== null;
  }

  getResult() {
    return { winner: this.result === "draw" ? null : this.result, isDraw: this.result === "draw" };
  }

  getState(): TicTacToeState {
    return {
      board: [...this.board],
      currentTurn: this.currentTurn,
      playerX: this.playerX,
      playerO: this.playerO,
      result: this.result,
      winningLine: this.winningLine,
      moveCount: this.moveCount,
    };
  }

  getPlayerX(): string {
    return this.playerX;
  }

  getPlayerO(): string {
    return this.playerO;
  }
}
