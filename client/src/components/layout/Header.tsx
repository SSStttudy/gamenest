import styles from "../../styles/header.module.css";
import { useAppStore } from "../../stores/useAppStore";
import { useRoomStore } from "../../stores/useRoomStore";
import { useTranslation } from "../../i18n";

export function Header() {
  const nickname = useAppStore((s) => s.nickname);
  const onlineCount = useAppStore((s) => s.onlineCount);
  const currentView = useAppStore((s) => s.currentView);
  const leaveRoom = useRoomStore((s) => s.leaveRoom);
  const toggleLocale = useAppStore((s) => s.toggleLocale);
  const locale = useAppStore((s) => s.locale);
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>{t("app.title")}</div>
      <div className={styles.online}>
        <span className={styles.onlineDot} />
        {onlineCount} {t("header.online")}
      </div>
      <div className={styles.right}>
        {nickname && <span className={styles.nickname}>{nickname}</span>}
        <button className="btn btn-outline" onClick={toggleLocale}>
          {locale === "zh" ? "EN" : "中"}
        </button>
        {currentView === "room" && (
          <button className="btn btn-outline" onClick={leaveRoom}>
            {t("header.leaveRoom")}
          </button>
        )}
      </div>
    </header>
  );
}
