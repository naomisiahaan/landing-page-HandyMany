import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import { CheckIcon } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import styles from "./AudienceSection.module.css";

function Benefits({ items }) {
  return (
    <ul className={styles.benefits}>
      {items.map((item) => (
        <li key={item} className={styles.benefit}>
          <span className={styles.benefitIcon} aria-hidden="true">
            <CheckIcon />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AudienceSection() {
  const { audience } = CONTENT;

  return (
    <Section
      id="untuk-teknisi"
      labelledBy="audience-title"
      className={styles.section}
    >
      <Container>
        <Reveal>
          <h2 id="audience-title" className="visually-hidden">
            {audience.hiddenTitle}
          </h2>

          <div className={styles.grid}>
            <article className={styles.card}>
              <h3 className={styles.title}>{audience.customers.title}</h3>
              <p className={styles.text}>{audience.customers.text}</p>
              <Benefits items={audience.customers.benefits} />
              <CtaLink
                base={CONFIG.CTA_URL}
                eventName="klik_daftar"
                lokasi="kartu_pelanggan"
                className={styles.cardCta}
              >
                {audience.customers.cta}
              </CtaLink>
            </article>

            <article className={styles.card}>
              <h3 className={styles.title}>{audience.technicians.title}</h3>
              <p className={styles.text}>{audience.technicians.text}</p>
              <Benefits items={audience.technicians.benefits} />
              <CtaLink
                base={CONFIG.CTA_TEKNISI_URL}
                peran={CONFIG.PERAN_TEKNISI}
                eventName="klik_teknisi"
                lokasi="kartu_teknisi"
                variant="secondary"
                className={styles.cardCta}
              >
                {audience.technicians.cta}
              </CtaLink>
            </article>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
