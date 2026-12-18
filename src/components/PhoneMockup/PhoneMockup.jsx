import { useState } from "react";
import { SCREENSHOTS } from "../../content.js";
import {
  assetSrc,
  availableExtension,
  screenshotSrc,
} from "../../lib/screenshots.js";
import { useInView } from "../../lib/useInView.js";
import styles from "./PhoneMockup.module.css";

const HERO = SCREENSHOTS.hero;

function initialStage() {
  return availableExtension(HERO.id) ? "asset" : "legacy";
}

export default function PhoneMockup() {
  const [stage, setStage] = useState(initialStage);
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: "0px",
    once: false,
  });
  const ext = availableExtension(HERO.id);
  const asset =
    stage === "asset" && ext ? screenshotSrc(HERO.id, ext) : null;
  const src =
    stage === "legacy" ? assetSrc(HERO.fallback) : asset;
  const active = inView ? "true" : "false";

  const handleError = () => {
    setStage((current) => (current === "asset" ? "legacy" : "failed"));
  };

  return (
    <div ref={ref} className={styles.panel}>
      <div className={styles.rings} aria-hidden="true" data-active={active}>
        <span className={styles.ring} />
        <span className={`${styles.ring} ${styles.ringMid}`} />
        <span className={`${styles.ring} ${styles.ringOuter}`} />
      </div>

      <div className={styles.parallax}>
        <div className={styles.phone} data-mode={stage} data-active={active}>
          {src ? (
            <img
              className={styles.image}
              src={src}
              alt={HERO.alt}
              width={stage === "asset" ? HERO.width : HERO.fallbackWidth}
              height={stage === "asset" ? HERO.height : HERO.fallbackHeight}
              fetchPriority="high"
              decoding="async"
              onError={handleError}
            />
          ) : (
            <div
              className={styles.placeholder}
              role="img"
              aria-label={HERO.placeholder}
            >
              {HERO.placeholder}
            </div>
          )}
        </div>
      </div>

      <span className={styles.shadow} aria-hidden="true" data-active={active} />
    </div>
  );
}
