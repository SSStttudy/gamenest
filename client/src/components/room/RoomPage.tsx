import { useEffect, useRef } from "react";
import { useRoomStore } from "../../stores/useRoomStore";
import { useGameStore } from "../../stores/useGameStore";
import { PlayerList } from "./PlayerList";
import { ReadyButton } from "./ReadyButton";
import { ChatPanel } from "./ChatPanel";
import { GameArea } from "../game/GameArea";
import styles from "../../styles/room.module.css";

export function RoomPage() {
  const room = useRoomStore((s) => s.currentRoom);
  const leaveRoom = useRoomStore((s) => s.leaveRoom);
  const gamePhase = useGameStore((s) => s.gamePhase);

  // Auto-scroll chat
  const chatRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles.roomLayout}>
      <div>
        <PlayerList />
        <ReadyButton />
        <button className={styles.leaveBtn} onClick={leaveRoom}>
          Leave Room
        </button>
      </div>
      <GameArea />
      <ChatPanel />
    </div>
  );
}
