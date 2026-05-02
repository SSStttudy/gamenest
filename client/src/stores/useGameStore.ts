import { create } from "zustand";
import type { CellValue, TicTacToeState } from "@gamenest/shared";
import { useAppStore } from "./useAppStore";

type GamePhase = "idle" | "countdown" | "playing" | "finished";

interface GameState {
  board: CellValue[];
  currentTurn: "X" | "O";
  mySymbol: "X" | "O" | null;
  result: "X" | "O" | "draw" | null;
  winningLine: number[] | null;
  gamePhase: GamePhase;
  countdown: number;
  restartRequested: boolean;
  opponentRequestedRestart: boolean;

  updateGameState: (state: TicTacToeState) => void;
  setMySymbol: (symbol: "X" | "O" | null) => void;
  setGamePhase: (phase: GamePhase) => void;
  setCountdown: (n: number) => void;
  setRestartRequested: (v: boolean) => void;
  setOpponentRequestedRestart: (v: boolean) => void;
  makeMove: (cellIndex: number) => void;
  requestRestart: () => void;
  reset: () => void;
}

const initialBoard: CellValue[] = Array(9).fill(null);

export const useGameStore = create<GameState>((set, get) => ({
  board: [...initialBoard],
  currentTurn: "X",
  mySymbol: null,
  result: null,
  winningLine: null,
  gamePhase: "idle",
  countdown: 0,
  restartRequested: false,
  opponentRequestedRestart: false,

  updateGameState: (state) =>
    set({
      board: state.board,
      currentTurn: state.currentTurn,
      result: state.result,
      winningLine: state.winningLine,
    }),

  setMySymbol: (symbol) => set({ mySymbol: symbol }),
  setGamePhase: (phase) => set({ gamePhase: phase }),
  setCountdown: (n) => set({ countdown: n }),
  setRestartRequested: (v) => set({ restartRequested: v }),
  setOpponentRequestedRestart: (v) => set({ opponentRequestedRestart: v }),

  makeMove: (cellIndex) => {
    const socket = useAppStore.getState().socket;
    socket?.emit("game:move", { cellIndex });
  },

  requestRestart: () => {
    const socket = useAppStore.getState().socket;
    socket?.emit("game:restart");
    set({ restartRequested: true });
  },

  reset: () =>
    set({
      board: [...initialBoard],
      currentTurn: "X",
      mySymbol: null,
      result: null,
      winningLine: null,
      gamePhase: "idle",
      countdown: 0,
      restartRequested: false,
      opponentRequestedRestart: false,
    }),
}));
