// Connection & Identity
export const EVENT_LOBBY_PLAYER_COUNT = "lobby:playerCount" as const;

// Lobby
export const EVENT_LOBBY_GET_ROOMS = "lobby:getRooms" as const;
export const EVENT_LOBBY_ROOM_LIST = "lobby:roomList" as const;

// Room Management
export const EVENT_ROOM_CREATE = "room:create" as const;
export const EVENT_ROOM_CREATED = "room:created" as const;
export const EVENT_ROOM_JOIN = "room:join" as const;
export const EVENT_ROOM_JOINED = "room:joined" as const;
export const EVENT_ROOM_PLAYER_JOINED = "room:playerJoined" as const;
export const EVENT_ROOM_LEAVE = "room:leave" as const;
export const EVENT_ROOM_LEFT = "room:left" as const;
export const EVENT_ROOM_UPDATED = "room:updated" as const;
export const EVENT_ROOM_ERROR = "room:error" as const;

// Chat
export const EVENT_CHAT_SEND = "chat:send" as const;
export const EVENT_CHAT_MESSAGE = "chat:message" as const;

// Ready System
export const EVENT_ROOM_READY = "room:ready" as const;
export const EVENT_ROOM_READY_CHANGED = "room:readyChanged" as const;

// Game
export const EVENT_GAME_STARTING = "game:starting" as const;
export const EVENT_GAME_STARTED = "game:started" as const;
export const EVENT_GAME_MOVE = "game:move" as const;
export const EVENT_GAME_MOVED = "game:moved" as const;
export const EVENT_GAME_OVER = "game:over" as const;
export const EVENT_GAME_RESTART = "game:restart" as const;
export const EVENT_GAME_RESTARTED = "game:restarted" as const;

// Disconnection
export const EVENT_ROOM_PLAYER_DISCONNECTED = "room:playerDisconnected" as const;
export const EVENT_ROOM_PLAYER_RECONNECTED = "room:playerReconnected" as const;
export const EVENT_ROOM_FORFEIT = "room:forfeit" as const;
