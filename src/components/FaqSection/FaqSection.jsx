import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { CONTENT } from "../../content.js";
import styles from "./FaqSection.module.css";

function toggleFromKeyboard(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (event.repeat) return;
  const details = event.currentTarget.parentElement;
  if (details?.tagName === "DETAILS") {
    details.open = !details.open;
  }
}

function Answer({ item }) {
  if (item.answer) {
    return <p>{item.answer}</p>;
  }

  return (
    <p>
      {item.answerBefore}
      <a href={item.linkHref}>{item.linkLabel}</a>
      {item.answerAfter}
    </p>
  );
}

export default function FaqSection() {
  const { faq } = CONTENT;
  const items = faq.data ? [...faq.items, faq.data] : faq.items;

  return (
    <Section id="faq" labelledBy="faq-title" className={styles.section}>
      <Container>
        <Reveal>
          <div className={styles.head}>
            <h2 id="faq-title" className={styles.title}>
              {faq.title}
            </h2>
          </div>

          <div className={styles.list}>
            {items.map((item) => (
              <details key={item.id} className={styles.item}>
                <summary
                  className={styles.summary}
                  onKeyDown={toggleFromKeyboard}
                >
                  <span className={styles.question}>{item.question}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </summary>
                <div className={styles.answer}>
                  <Answer item={item} />
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
