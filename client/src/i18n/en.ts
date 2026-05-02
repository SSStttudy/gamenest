import type { LocaleKey } from "./zh";

export const en: Record<LocaleKey, string> = {
  // NicknameInput
  "app.title": "GameNest",
  "app.subtitle": "Enter your nickname to start playing",
  "nickname.placeholder": "Your nickname...",
  "nickname.connecting": "Connecting...",
  "nickname.enter": "Enter",

  // Header
  "header.online": "online",
  "header.leaveRoom": "Leave Room",

  // Lobby
  "lobby.games": "Games",
  "lobby.rooms": "Rooms",
  "lobby.tictactoe.title": "Tic-Tac-Toe",
  "lobby.tictactoe.desc": "Classic 2-player strategy game. Get three in a row to win!",
  "lobby.play": "Play",

  // RoomList
  "roomList.empty": "No rooms available. Create one to start playing!",
  "roomList.room": "Room",
  "roomList.game": "Game",
  "roomList.players": "Players",
  "roomList.status": "Status",
  "roomList.join": "Join",
  "roomList.waiting": "Waiting",
  "roomList.inGame": "In Game",
  "roomList.finished": "Finished",

  // CreateRoomModal
  "createRoom.title": "Create Room",
  "createRoom.placeholder": "Room name...",
  "createRoom.cancel": "Cancel",
  "createRoom.create": "Create",

  // PlayerList
  "playerList.title": "Players",
  "playerList.you": " (You)",
  "playerList.host": "Host",
  "playerList.watching": "Watching",
  "playerList.ready": "Ready",
  "playerList.notReady": "Not Ready",

  // ReadyButton
  "ready.cancel": "Cancel Ready",
  "ready.start": "Ready Up",

  // ChatPanel
  "chat.title": "Chat",
  "chat.placeholder": "Type a message...",
  "chat.send": "Send",

  // RoomPage
  "room.leave": "Leave Room",

  // GameArea
  "game.countdownLabel": "Game starts in...",
  "game.waitingJoin": "Waiting for another player to join...",
  "game.waitingReady": "Both players: click Ready to start!",

  // TicTacToeGame
  "game.restartWaiting": "Waiting for opponent...",
  "game.playAgain": "Play Again",
  "game.restartAgree": "Waiting for opponent to agree...",
  "game.spectating": "Spectating — players can request a rematch",

  // TicTacToeStatus
  "game.wins": "{player} wins!",
  "game.draw": "It's a draw!",
  "game.youWin": "You Win!",
  "game.youLose": "You Lose!",
  "game.spectatingTurn": "Watching: {player}'s turn",
  "game.yourTurn": "Your turn ({symbol})",
  "game.opponentTurn": "Opponent's turn...",

  // System messages
  "system.disconnected": "{nickname} disconnected — waiting to reconnect...",
  "system.reconnected": "{nickname} reconnected!",
  "system.gameOver": "Game over: {reason}",

  // Language toggle
  "lang.label": "中",
};
