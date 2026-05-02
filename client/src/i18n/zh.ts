export const zh = {
  // NicknameInput
  "app.title": "GameNest",
  "app.subtitle": "输入昵称开始游戏",
  "nickname.placeholder": "你的昵称...",
  "nickname.connecting": "连接中...",
  "nickname.enter": "进入",

  // Header
  "header.online": "在线",
  "header.leaveRoom": "离开房间",

  // Lobby
  "lobby.games": "游戏",
  "lobby.rooms": "房间",
  "lobby.tictactoe.title": "井字棋",
  "lobby.tictactoe.desc": "经典双人策略游戏，三子连线即可获胜！",
  "lobby.play": "开始",

  // RoomList
  "roomList.empty": "暂无房间，创建一个开始游戏吧！",
  "roomList.room": "房间",
  "roomList.game": "游戏",
  "roomList.players": "玩家",
  "roomList.status": "状态",
  "roomList.join": "加入",
  "roomList.waiting": "等待中",
  "roomList.inGame": "游戏中",
  "roomList.finished": "已结束",

  // CreateRoomModal
  "createRoom.title": "创建房间",
  "createRoom.placeholder": "房间名称...",
  "createRoom.cancel": "取消",
  "createRoom.create": "创建",

  // PlayerList
  "playerList.title": "玩家",
  "playerList.you": "（你）",
  "playerList.host": "房主",
  "playerList.watching": "观战中",
  "playerList.ready": "已准备",
  "playerList.notReady": "未准备",

  // ReadyButton
  "ready.cancel": "取消准备",
  "ready.start": "准备",

  // ChatPanel
  "chat.title": "聊天",
  "chat.placeholder": "输入消息...",
  "chat.send": "发送",

  // RoomPage
  "room.leave": "离开房间",

  // GameArea
  "game.countdownLabel": "游戏即将开始...",
  "game.waitingJoin": "等待其他玩家加入...",
  "game.waitingReady": "双方玩家点击准备开始！",

  // TicTacToeGame
  "game.restartWaiting": "等待对手中...",
  "game.playAgain": "再来一局",
  "game.restartAgree": "等待对手同意...",
  "game.spectating": "观战中 — 玩家可以申请重赛",

  // TicTacToeStatus
  "game.wins": "{player} 获胜！",
  "game.draw": "平局！",
  "game.youWin": "你赢了！",
  "game.youLose": "你输了！",
  "game.spectatingTurn": "观战中：{player} 的回合",
  "game.yourTurn": "你的回合 ({symbol})",
  "game.opponentTurn": "对手回合...",

  // System messages
  "system.disconnected": "{nickname} 断开连接 — 等待重连...",
  "system.reconnected": "{nickname} 重新连接！",
  "system.gameOver": "游戏结束：{reason}",

  // Language toggle
  "lang.label": "EN",
} as const;

export type LocaleKey = keyof typeof zh;
