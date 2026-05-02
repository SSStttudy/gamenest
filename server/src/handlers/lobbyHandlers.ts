import type { Server, Socket } from "socket.io";
import {
  EVENT_LOBBY_GET_ROOMS,
  EVENT_LOBBY_ROOM_LIST,
  EVENT_LOBBY_PLAYER_COUNT,
} from "@gamenest/shared";
import { RoomManager } from "../managers/RoomManager";
import { PlayerManager } from "../managers/PlayerManager";

export function registerLobbyHandlers(io: Server, socket: Socket): void {
  socket.on(EVENT_LOBBY_GET_ROOMS, () => {
    socket.emit(EVENT_LOBBY_ROOM_LIST, RoomManager.getRoomList());
  });
}
