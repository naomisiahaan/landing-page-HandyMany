import { useState } from "react";
import { CONTENT } from "../../content.js";
import styles from "./PhoneMockup.module.css";

const SCREENSHOT_SRC = `${import.meta.env.BASE_URL}assets/app-screenshot.png`;

export default function PhoneMockup() {
  const [failed, setFailed] = useState(false);

  return (
    <div className={styles.panel}>
      <div className={styles.rings} aria-hidden="true">
        <span className={styles.ring} />
        <span className={`${styles.ring} ${styles.ringMid}`} />
        <span className={`${styles.ring} ${styles.ringOuter}`} />
      </div>

      <div className={styles.phone}>
        <div className={styles.screen}>
          {failed ? (
            <div
              className={styles.placeholder}
              role="img"
              aria-label={CONTENT.hero.imageFallback}
            >
              {CONTENT.hero.imageFallback}
            </div>
          ) : (
            <img
              className={styles.image}
              src={SCREENSHOT_SRC}
              alt={CONTENT.hero.imageAlt}
              width="540"
              height="1170"
              fetchPriority="high"
              decoding="async"
              onError={() => setFailed(true)}
            />
          )}
        </div>
        <div className={styles.notch} aria-hidden="true" />
      </div>
    </div>
  );
}
