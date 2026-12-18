import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import PhoneMockup from "../PhoneMockup/PhoneMockup.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section id="top" labelledBy="hero-title" className={styles.hero}>
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            {CONTENT.hero.badge}
          </p>

          <h1 id="hero-title" className={styles.title}>
            {CONTENT.hero.title}
          </h1>

          <p className={styles.lead}>{CONTENT.hero.lead}</p>

          <div className={styles.actions}>
            <CtaLink
              base={CONFIG.CTA_URL}
              eventName="klik_daftar"
              lokasi="hero"
              className={styles.primaryCta}
            >
              {CONTENT.ctaDaftar}
            </CtaLink>

            <CtaLink
              base={CONFIG.CTA_TEKNISI_URL}
              peran={CONFIG.PERAN_TEKNISI}
              eventName="klik_teknisi"
              lokasi="hero"
              text
            >
              {CONTENT.hero.techLink}
            </CtaLink>
          </div>
        </div>

        <div className={styles.mockup}>
          <PhoneMockup />
        </div>
      </Container>
    </Section>
  );
}
