import type { Player } from "@gamenest/shared";

class PlayerManagerClass {
  private players = new Map<string, Player>();

  addPlayer(id: string, nickname: string): void {
    this.players.set(id, { id, nickname, currentRoomId: null });
  }

  removePlayer(id: string): void {
    this.players.delete(id);
  }

  getPlayer(id: string): Player | undefined {
    return this.players.get(id);
  }

  getPlayerCount(): number {
    return this.players.size;
  }

  setPlayerRoom(id: string, roomId: string | null): void {
    const player = this.players.get(id);
    if (player) player.currentRoomId = roomId;
  }
}

export const PlayerManager = new PlayerManagerClass();
