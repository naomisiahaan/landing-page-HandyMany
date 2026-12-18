import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { CheckCircleIcon } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import logoUrl from "../../assets/logo fix.svg";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  const { services } = CONTENT;

  return (
    <Section id="layanan" labelledBy="services-title" className={styles.section}>
      <Container>
        <div className={styles.layout}>
          <Reveal className={styles.head}>
            <p className={styles.eyebrow}>{services.eyebrow}</p>
            <h2 id="services-title" className={styles.title}>
              {services.title}
            </h2>
            <p className={styles.description}>{services.description}</p>

            <div className={styles.visual} aria-hidden="true">
              <div className={styles.visualCard}>
                <div className={styles.visualTop}>
                  <img
                    src={logoUrl}
                    alt=""
                    aria-hidden="true"
                    width="38"
                    height="38"
                    className={styles.visualLogo}
                  />
                  <span className={styles.visualName}>{CONTENT.brand}</span>
                </div>
                <div className={styles.visualRows}>
                  <div className={styles.visualRow}>
                    <span className={styles.dot} />
                    Profil terverifikasi
                  </div>
                  <div className={styles.visualRow}>
                    <span className={styles.dot} />
                    Portofolio pekerjaan
                  </div>
                  <div className={styles.visualRow}>
                    <span className={styles.dot} />
                    Rating &amp; ulasan
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal as="div" className={styles.list} stagger>
            {services.items.map((item) => (
              <div key={item.title} className={styles.item} data-reveal-item>
                <span className={styles.icon}>
                  <CheckCircleIcon />
                </span>
                <div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemDesc}>{item.description}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
