
import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./Hero.module.css";

import gambarPengguna from "../../assets/15 – Beranda Pengguna.png";
import gambarTeknisi from "../../assets/61 · Dashboard Penyedia — Gratis.png";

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
          <div className={`${styles.phone} ${styles.phoneUser}`}>
            <img
              src={gambarPengguna}
              alt="Tampilan beranda aplikasi HandyMany untuk pengguna jasa"
            />
          </div>

          <div className={`${styles.phone} ${styles.phoneTechnician}`}>
            <img
              src={gambarTeknisi}
              alt="Tampilan dashboard aplikasi HandyMany untuk teknisi"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}