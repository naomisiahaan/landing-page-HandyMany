import SiteHeader from "../components/SiteHeader/SiteHeader.jsx";
import Container from "../components/Container/Container.jsx";
import Button from "../components/Button/Button.jsx";
import { CheckIcon } from "../components/Icons.jsx";
import { CONTENT } from "../content.js";
import { CONFIG } from "../config.js";
import { trackEvent } from "../lib/analytics.js";
import styles from "./ThankYouPage.module.css";

export default function ThankYouPage() {
  const { thankYou } = CONTENT;

  return (
    <>
      <SiteHeader minimal />
      <main id="konten" className={styles.main}>
        <Container>
          <section className={styles.card} aria-labelledby="thanks-title">
            <span className={styles.iconCircle} aria-hidden="true">
              <CheckIcon />
            </span>

            <h1 id="thanks-title" className={styles.title}>
              {thankYou.title}
            </h1>
            <p className={styles.lead}>{thankYou.lead}</p>

            <Button
              href={CONFIG.UNDUH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.download}
              onClick={() => trackEvent("klik_unduh")}
            >
              {thankYou.download}{" "}
              <span className="visually-hidden">{thankYou.newTab}</span>
            </Button>

            <ol className={styles.steps}>
              {thankYou.steps.map((step, index) => (
                <li key={step} className={styles.step}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <a className={styles.back} href="index.html">
              {thankYou.back}
            </a>
          </section>
        </Container>
      </main>
    </>
  );
}
