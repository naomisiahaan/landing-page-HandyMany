import { useState } from "react";
import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import Button from "../Button/Button.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import { ChevronDownIcon, MessageIcon } from "../Icons.jsx";
import { CONTENT } from "../../content.js";
import { CONFIG } from "../../config.js";
import { trackEvent } from "../../lib/analytics.js";
import styles from "./FaqSection.module.css";

function whatsappHref(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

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
  const { help } = faq;
  const items = [
    ...faq.items,
    ...(faq.data ? [faq.data] : []),
    ...(faq.afterData ?? []),
  ];
  const [openId, setOpenId] = useState(
    () => items[0]?.id ?? null,
  );

  const waRaw =
    typeof CONFIG.KONTAK_WHATSAPP === "string"
      ? CONFIG.KONTAK_WHATSAPP.trim()
      : "";
  const emailRaw =
    typeof CONFIG.KONTAK_EMAIL === "string"
      ? CONFIG.KONTAK_EMAIL.trim().replace(/[\r\n]/g, "")
      : "";
  const waHref = whatsappHref(waRaw);
  const emailHref = emailRaw ? `mailto:${emailRaw}` : null;
  const contact = waHref
    ? { href: waHref, label: help.whatsappCta }
    : emailHref
      ? { href: emailHref, label: help.emailCta }
      : null;

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <Section id="faq" labelledBy="faq-title" className={styles.section}>
      <Container>
        <div className={styles.layout}>
          <div className={styles.leftColumn}>
            <Reveal className={styles.intro}>
              <p className={styles.badge}>{faq.badge}</p>
              <h2 id="faq-title" className={styles.title}>
                {faq.title}
              </h2>
              <p className={styles.subtitle}>{faq.subtitle}</p>
            </Reveal>

            <Reveal className={styles.help}>
              <span className={styles.helpIcon} aria-hidden="true">
                <MessageIcon />
              </span>
              <h3 id="faq-help-title" className={styles.helpTitle}>
                {help.title}
              </h3>
              <p className={styles.helpText}>
                {contact ? help.contactText : help.fallbackText}
              </p>
              {contact ? (
                <Button
                  href={contact.href}
                  variant="secondary"
                  fullWidth
                  className={styles.helpButton}
                  onClick={() =>
                    trackEvent("klik_kontak", { lokasi: "faq" })
                  }
                >
                  {contact.label}
                </Button>
              ) : (
                <CtaLink
                  base={CONFIG.CTA_URL}
                  eventName="klik_daftar"
                  lokasi="faq"
                  fullWidth
                  className={styles.helpButton}
                >
                  {help.fallbackCta}
                </CtaLink>
              )}
            </Reveal>
          </div>

          <Reveal className={styles.list} stagger>
            {items.map((item, index) => {
              const open = openId === item.id;
              const buttonId = `faq-${index}-btn`;
              const panelId = `faq-${index}-panel`;

              return (
                <div
                  key={item.id}
                  className={styles.itemWrap}
                  data-reveal-item
                >
                  <div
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
                        <span className={styles.chevron} aria-hidden="true">
                          <ChevronDownIcon />
                        </span>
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
                      <div className={styles.panelInner} inert={!open}>
                        <div className={styles.answer}>
                          <Answer item={item} open={open} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
