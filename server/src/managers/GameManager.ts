import type { MoveResult, TicTacToeState } from "@gamenest/shared";
import { TicTacToe } from "../games/TicTacToe";

class GameManagerClass {
  private games = new Map<string, TicTacToe>();

  createGame(roomId: string, playerX: string, playerO: string): TicTacToe {
    const game = new TicTacToe(playerX, playerO);
    this.games.set(roomId, game);
    return game;
  }

  getGame(roomId: string): TicTacToe | undefined {
    return this.games.get(roomId);
  }

  makeMove(roomId: string, playerId: string, cellIndex: number): MoveResult {
    const game = this.games.get(roomId);
    if (!game) return { valid: false, error: "Game not found" };
    return game.makeMove(playerId, cellIndex);
  }

  removeGame(roomId: string): void {
    this.games.delete(roomId);
  }

  resetGame(roomId: string, swapSides: boolean): TicTacToe | null {
    const oldGame = this.games.get(roomId);
    if (!oldGame) return null;

    let playerX: string;
    let playerO: string;

    if (swapSides) {
      playerX = oldGame.getPlayerO();
      playerO = oldGame.getPlayerX();
    } else {
      playerX = oldGame.getPlayerX();
      playerO = oldGame.getPlayerO();
    }

    const game = new TicTacToe(playerX, playerO);
    this.games.set(roomId, game);
    return game;
  }
}

export const GameManager = new GameManagerClass();
