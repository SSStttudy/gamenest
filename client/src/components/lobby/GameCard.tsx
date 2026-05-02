import styles from "../../styles/lobby.module.css";

interface Props {
  title: string;
  description: string;
  onPlay: () => void;
}

export function GameCard({ title, description, onPlay }: Props) {
  return (
    <div className={styles.gameCard}>
      <h3 className={styles.gameCardTitle}>{title}</h3>
      <p className={styles.gameCardDesc}>{description}</p>
      <button className={styles.playBtn} onClick={onPlay}>
        Play
      </button>
    </div>
  );
}
