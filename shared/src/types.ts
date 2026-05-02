// Player
export interface Player {
  id: string;
  nickname: string;
  currentRoomId: string | null;
}

// Room
export type RoomStatus = "waiting" | "playing" | "finished";

export interface RoomPlayer {
  playerId: string;
  nickname: string;
  isReady: boolean;
  isHost: boolean;
  isSpectator: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderNickname: string;
  text: string;
  timestamp: number;
  isSystem: boolean;
}

export type CellValue = "X" | "O" | null;

export interface TicTacToeState {
  board: CellValue[];
  currentTurn: "X" | "O";
  playerX: string;
  playerO: string;
  result: "X" | "O" | "draw" | null;
  winningLine: number[] | null;
  moveCount: number;
}

export interface Room {
  id: string;
  name: string;
  gameType: string;
  status: RoomStatus;
  players: RoomPlayer[];
  chat: ChatMessage[];
  gameState: TicTacToeState | null;
  maxPlayers: number;
  createdAt: number;
}

export interface RoomSummary {
  id: string;
  name: string;
  gameType: string;
  playerCount: number;
  maxPlayers: number;
  status: RoomStatus;
}

export interface JoinResult {
  success: boolean;
  role?: "player" | "spectator";
  error?: string;
}

export interface LeaveResult {
  roomDeleted: boolean;
  wasInGame: boolean;
  remainingPlayerId?: string;
}

export interface ReadyResult {
  allReady: boolean;
  playerCount: number;
  readyCount: number;
}

export interface MoveResult {
  valid: boolean;
  state?: TicTacToeState;
  error?: string;
}
