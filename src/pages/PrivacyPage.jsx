import SiteHeader from "../components/SiteHeader/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter/SiteFooter.jsx";
import Container from "../components/Container/Container.jsx";
import { CONTENT } from "../content.js";
import styles from "./PrivacyPage.module.css";

function isFilled(value) {
  return typeof value === "string" && value.trim() !== "";
}

export default function PrivacyPage() {
  const isDev = Boolean(import.meta.env.DEV);
  const { privacy } = CONTENT;

  const hasUpdated = isFilled(privacy.updated);
  const updatedText = hasUpdated
    ? privacy.updated.trim()
    : isDev
      ? privacy.updatedFallback
      : privacy.neutralFallback;
  const updatedIsPlaceholder = !hasUpdated && isDev;

  return (
    <>
      <SiteHeader crossPage />
      <main id="konten" className={styles.main}>
        <Container>
          <article className={styles.article} aria-labelledby="privacy-title">
            {isDev && (
              <p className={styles.notice} role="note">
                {privacy.ownerNotice}
              </p>
            )}

            <h1 id="privacy-title" className={styles.title}>
              {privacy.title}
            </h1>

            <ol className={styles.sections}>
              {privacy.sections.map((section) => {
                const fixedText = isFilled(section.text)
                  ? section.text
                  : isFilled(section.value)
                    ? section.value
                    : null;
                const body =
                  fixedText ??
                  (isDev ? section.placeholder : privacy.neutralFallback);
                const bodyClass = fixedText
                  ? undefined
                  : isDev
                    ? styles.placeholder
                    : styles.neutral;

                return (
                  <li key={section.id} className={styles.sectionItem}>
                    <section
                      className={styles.section}
                      aria-labelledby={`privacy-${section.id}`}
                    >
                      <h2
                        id={`privacy-${section.id}`}
                        className={styles.sectionTitle}
                      >
                        {section.title}
                      </h2>
                      <p className={bodyClass}>{body}</p>
                    </section>
                  </li>
                );
              })}
            </ol>

            <p className={styles.updated}>
              {privacy.updatedLabel}:{" "}
              <span
                className={
                  updatedIsPlaceholder ? styles.placeholder : undefined
                }
              >
                {updatedText}
              </span>
            </p>
          </article>
        </Container>
      </main>
      <SiteFooter crossPage />
    </>
  );
}
