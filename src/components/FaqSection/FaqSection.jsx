import { useState } from "react";
import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { CONTENT } from "../../content.js";
import styles from "./FaqSection.module.css";

function Answer({ item, open }) {
  if (item.answer) {
    return <p>{item.answer}</p>;
  }

  return (
    <p>
      {item.answerBefore}
      <a href={item.linkHref} tabIndex={open ? undefined : -1}>
        {item.linkLabel}
      </a>
      {item.answerAfter}
    </p>
  );
}

export default function FaqSection() {
  const { faq } = CONTENT;
  const items = [
    ...faq.items,
    ...(faq.data ? [faq.data] : []),
    ...(faq.afterData ?? []),
  ];
  const [openIds, setOpenIds] = useState(() => new Set());

  const toggle = (id) => {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <Section id="faq" labelledBy="faq-title" className={styles.section}>
      <Container>
        <Reveal>
          <div className={styles.head}>
            <h2 id="faq-title" className={styles.title}>
              {faq.title}
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className={styles.list}>
            {items.map((item, index) => {
              const open = openIds.has(item.id);
              const buttonId = `faq-${index}-btn`;
              const panelId = `faq-${index}-panel`;

              return (
                <div
                  key={item.id}
                  className={styles.item}
                  data-open={open ? "true" : "false"}
                >
                  <h3 className={styles.heading}>
                    <button
                      type="button"
                      id={buttonId}
                      className={styles.trigger}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                    >
                      <span className={styles.question}>{item.question}</span>
                      <span className={styles.icon} aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={open ? undefined : "true"}
                    className={styles.panel}
                    data-open={open ? "true" : "false"}
                    inert={!open}
                  >
                    <div className={styles.panelInner}>
                      <div className={styles.answer}>
                        <Answer item={item} open={open} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
