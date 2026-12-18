import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./ClosingCta.module.css";

export default function ClosingCta() {
  return (
    <Section
      id="siap-mencoba"
      labelledBy="closing-title"
      className={styles.closing}
    >
      <Container className={styles.inner}>
        <h2 id="closing-title" className={styles.title}>
          {CONTENT.closing.title}
        </h2>
        <p className={styles.text}>{CONTENT.closing.text}</p>
        <CtaLink
          base={CONFIG.CTA_URL}
          eventName="klik_daftar"
          lokasi="penutup"
        >
          {CONTENT.closing.cta}
        </CtaLink>
      </Container>
    </Section>
  );
}
