import { useEffect, useRef, useState } from "react";
import Container from "../Container/Container.jsx";
import Section from "../Section/Section.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import CtaLink from "../Button/CtaLink.jsx";
import PhoneMockup from "../PhoneMockup/PhoneMockup.jsx";
import { CONFIG } from "../../config.js";
import { trackEvent } from "../../lib/analytics.js";
import { ROLES, ORDER_STAGES } from "../../data/appTour.js";
import styles from "./AppShowcaseSection.module.css";

const EXTENSIONS = ["webp", "png", "svg"];

function screenBase(roleId, layar) {
  return `${import.meta.env.BASE_URL}assets/app/${roleId}/${layar}`;
}

function preloadScreen(roleId, layar, gambar) {
  if (gambar) {
    const img = new Image();
    img.src = gambar;
    return;
  }
  if (!layar) return;
  const img = new Image();
  const base = screenBase(roleId, layar);
  let i = 0;
  img.onerror = () => {
    i += 1;
    if (i < EXTENSIONS.length) img.src = `${base}.${EXTENSIONS[i]}`;
  };
  img.src = `${base}.${EXTENSIONS[0]}`;
}

function ScreenImageInner({ roleId, feature, eager = false }) {
  const [extIndex, setExtIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const key = `${roleId}:${feature.layar ?? feature.id}`;
  const isSoon = feature.status === "segera" || (!feature.layar && !feature.gambar);

  if (isSoon) {
    return (
      <div className={styles.soonScreen} role="img" aria-label={`Layar ${feature.judul} di aplikasi HandyMany`}>
        <div className={styles.soonIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 8v4l2.5 1.5" />
          </svg>
        </div>
        <p className={styles.soonLabel}>Segera hadir</p>
        <p className={styles.soonTitle}>{feature.judul}</p>
      </div>
    );
  }

  if (failed) {
    return (
      <div className={styles.placeholder} role="img" aria-label={`Layar ${feature.judul} di aplikasi HandyMany`}>
        <span className={styles.placeholderLabel}>Tangkapan layar</span>
        <span className={styles.placeholderTitle}>{feature.judul}</span>
      </div>
    );
  }

  const src = feature.gambar || `${screenBase(roleId, feature.layar)}.${EXTENSIONS[extIndex]}`;

  return (
    <img
      key={`${key}:${feature.gambar ? "asset" : extIndex}`}
      className={styles.screenImage}
      src={src}
      alt={`Layar ${feature.judul} di aplikasi HandyMany`}
      width={720}
      height={1600}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => {
        if (!feature.gambar && extIndex < EXTENSIONS.length - 1) setExtIndex((i) => i + 1);
        else setFailed(true);
      }}
    />
  );
}

export function ScreenImage({ roleId, feature, eager = false }) {
  const key = `${roleId}:${feature.layar ?? feature.id}`;
  return <ScreenImageInner key={key} roleId={roleId} feature={feature} eager={eager} />;
}

function roleFromHash(hash) {
  const h = (hash || "").replace("#", "");
  if (h === "teknisi") return "teknisi";
  if (h === "pengguna") return "pengguna";
  return null;
}

const techRole = ROLES.find((r) => r.id === "teknisi");
const lastAvailable = techRole.features.map((f) => f.status).lastIndexOf("tersedia");
const techPostReg = techRole.features.slice(lastAvailable + 1);
const techPostRegAllSoon = techPostReg.length > 0 && techPostReg.every((f) => f.status === "segera");

export default function AppShowcaseSection({ standalone = false, sectionId = "aplikasi", headingLevel = 2, showAliases = true } = {}) {
  const [roleId, setRoleId] = useState(() => roleFromHash(window.location.hash) || "pengguna");
  const [featureIndex, setFeatureIndex] = useState({ pengguna: 0, teknisi: 0 });
  const [announce, setAnnounce] = useState("");
  const tabRefs = useRef({});
  const pointer = useRef(null);
  const didMount = useRef(false);

  const role = ROLES.find((r) => r.id === roleId) || ROLES[0];
  const activeIndex = featureIndex[roleId] ?? 0;
  const activeFeature = role.features[activeIndex] || role.features[0];

  useEffect(() => {
    const onHash = () => {
      const r = roleFromHash(window.location.hash);
      if (r) setRoleId(r);
    };
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!didMount.current) { didMount.current = true; return; }
    setAnnounce(`Layar: ${activeFeature.judul}, ${activeIndex + 1} dari ${role.features.length}`);
  }, [activeFeature, activeIndex, role]);

  useEffect(() => {
    const next = role.features[activeIndex + 1];
    if (next) preloadScreen(role.id, next.layar, next.gambar);
  }, [activeIndex, role]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const list = document.querySelector(`[data-feature-list="${roleId}"]`);
    const active = list?.querySelector('[aria-current="true"]');
    if (active && typeof active.scrollIntoView === "function") {
      active.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }, [activeIndex, roleId]);

  const selectRole = (nextId, userInitiated) => {
    if (nextId === roleId) return;
    setRoleId(nextId);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${nextId}`);
    }
    if (userInitiated) trackEvent("pilih_peran", { peran: nextId });
  };

  const selectFeature = (index, userInitiated) => {
    const safe = Math.max(0, Math.min(index, role.features.length - 1));
    setFeatureIndex((prev) => ({ ...prev, [roleId]: safe }));
    const f = role.features[safe];
    if (userInitiated) trackEvent("lihat_fitur", { peran: roleId, fitur: f.id });
  };

  const onTabKeyDown = (e) => {
    const ids = ROLES.map((r) => r.id);
    const current = ids.indexOf(roleId);
    let next = current;
    if (e.key === "ArrowRight") next = (current + 1) % ids.length;
    else if (e.key === "ArrowLeft") next = (current - 1 + ids.length) % ids.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ids.length - 1;
    else return;
    e.preventDefault();
    const nextId = ids[next];
    selectRole(nextId, true);
    tabRefs.current[nextId]?.focus();
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse") return;
    pointer.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = (e) => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    pointer.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) selectFeature(activeIndex + 1, true);
    else selectFeature(activeIndex - 1, true);
  };

  return (
    <Section id={sectionId} labelledBy="aplikasi-judul" className={styles.section}>
      {showAliases && (<><span id="peran" className={styles.alias} aria-hidden="true" /><span id="untuk-teknisi" className={styles.alias} aria-hidden="true" /></>)}
      <Container>
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>Isi aplikasi</p>
          {headingLevel === 1 ? <h1 id="aplikasi-judul" className={styles.title}>Lihat isi aplikasi</h1> : <h2 id="aplikasi-judul" className={styles.title}>Lihat isi aplikasi</h2>}
          <p className={styles.subtitle}>{standalone ? "Pilih peran untuk melihat fitur utamanya." : "Pilih peran untuk melihat apa saja yang ada di dalamnya."}</p>
        </Reveal>

        <Reveal>
          <div className={styles.tabs} role="tablist" aria-label="Pilih peran">
            {ROLES.map((r) => {
              const selected = r.id === roleId;
              return (
                <button
                  key={r.id}
                  ref={(el) => { tabRefs.current[r.id] = el; }}
                  role="tab"
                  type="button"
                  id={`tab-${r.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${r.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={[styles.tab, selected ? styles.tabActive : ""].filter(Boolean).join(" ")}
                  onClick={() => selectRole(r.id, true)}
                  onKeyDown={onTabKeyDown}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {ROLES.map((r) => {
          const selected = r.id === roleId;
          const idx = featureIndex[r.id] ?? 0;
          const feat = r.features[idx] || r.features[0];
          return (
            <div
              key={r.id}
              role="tabpanel"
              id={`panel-${r.id}`}
              aria-labelledby={`tab-${r.id}`}
              hidden={!selected}
              className={styles.panel}
            >
              {selected && (
                <>
                  <p className={styles.intro}>{r.intro}</p>
                  <div className={styles.tour}>
                    <div className={styles.phoneCol}>
                      <div className={styles.phoneStage}>
                        <PhoneMockup
                          className={styles.mockup}
                          frameClassName={styles.mockupFrame}
                          variant="tour"
                          showRings={false}
                          showShadow={true}
                          active="true"
                          label={`Tampilan aplikasi untuk ${r.label}`}
                        >
                          <div
                            className={styles.screenWrap}
                            onPointerDown={onPointerDown}
                            onPointerUp={onPointerUp}
                            onPointerCancel={() => { pointer.current = null; }}
                          >
                            <div className={styles.screenSlide} key={`${r.id}-${feat.id}`}>
                              <ScreenImage roleId={r.id} feature={feat} eager={idx === 0} />
                            </div>
                          </div>
                        </PhoneMockup>
                        <div className={styles.phoneNav}>
                          <button type="button" className={styles.navBtn} onClick={() => selectFeature(idx - 1, true)} disabled={idx === 0} aria-label="Layar sebelumnya">
                            <span aria-hidden="true">←</span>
                          </button>
                          <span className={styles.navCount} aria-hidden="true">{idx + 1} / {r.features.length}</span>
                          <button type="button" className={styles.navBtn} onClick={() => selectFeature(idx + 1, true)} disabled={idx === r.features.length - 1} aria-label="Layar berikutnya">
                            <span aria-hidden="true">→</span>
                          </button>
                        </div>
                        <div className={styles.dots} aria-label="Pilih layar">
                          {r.features.map((f, i) => (
                            <button
                              key={f.id}
                              type="button"
                              className={[styles.dot, i === idx ? styles.dotActive : ""].filter(Boolean).join(" ")}
                              aria-label={`Layar ${i + 1} dari ${r.features.length}: ${f.judul}`}
                              aria-pressed={i === idx}
                              aria-current={i === idx ? "true" : undefined}
                              onClick={() => selectFeature(i, true)}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={styles.featureCol}>
                      <p className={styles.featureColLabel}>Fitur {r.label.toLowerCase()}</p>
                      <ol className={styles.featureList} data-feature-list={r.id}>
                        {r.features.map((f, i) => {
                          const isActive = i === idx;
                          const isSoon = f.status === "segera";
                          return (
                            <li key={f.id}>
                              <button
                                type="button"
                                className={[styles.featureCard, isActive ? styles.featureCardActive : "", isSoon ? styles.featureCardSoon : ""].filter(Boolean).join(" ")}
                                aria-pressed={isActive}
                                aria-current={isActive ? "true" : undefined}
                                onClick={() => selectFeature(i, true)}
                                onMouseEnter={() => preloadScreen(r.id, f.layar, f.gambar)}
                                onFocus={() => preloadScreen(r.id, f.layar, f.gambar)}
                              >
                                <span className={styles.featureNum} aria-hidden="true">{i + 1}</span>
                                <span className={styles.featureBody}>
                                  <span className={styles.featureTitleRow}>
                                    <span className={styles.featureTitle}>{f.judul}</span>
                                    {isSoon && <span className={styles.badgeSoon}>Segera hadir</span>}
                                  </span>
                                  <span className={styles.featureDescWrap} aria-hidden={!isActive}>
                                    <span className={styles.featureDescInner}>
                                      <span className={styles.featureDesc}>{f.deskripsi}</span>
                                    </span>
                                  </span>
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ol>

                      <div className={styles.panelCta}>
                        <p className={styles.panelCtaText}>Tertarik mencoba versi uji coba?</p>
                        <CtaLink
                          base={r.cta.kind === "technician" ? CONFIG.CTA_TEKNISI_URL : CONFIG.CTA_URL}
                          peran={r.cta.kind === "technician" ? CONFIG.PERAN_TEKNISI : undefined}
                          eventName={r.cta.eventName}
                          lokasi={r.cta.lokasi}
                          variant={r.cta.kind === "technician" ? "secondary" : "primary"}
                          className={styles.panelCtaBtn}
                        >
                          {r.cta.label}
                        </CtaLink>
                      </div>
                    </div>
                  </div>

                  {r.id === "teknisi" && (
                    <div className={styles.mitraBand}>
                      <div className={styles.mitraBandCopy}>
                        <p className={styles.mitraBandLabel}>Teknisi</p>
                        <h3 className={styles.mitraBandTitle}>Punya keahlian jasa rumah? Tumbuh bersama HandyMany.</h3>
                        <p className={styles.mitraBandText}>
                          Daftar lebih awal sebagai teknisi dan jangkau pelanggan di Batam saat platform diluncurkan.
                        </p>
                      </div>
                      <div className={styles.mitraBandAction}>
                        <CtaLink
                          base={CONFIG.CTA_TEKNISI_URL}
                          peran={CONFIG.PERAN_TEKNISI}
                          eventName="klik_teknisi"
                          lokasi="tur_teknisi"
                          variant="inverse"
                          className={styles.mitraBandBtn}
                        >
                          Gabung sebagai Teknisi
                        </CtaLink>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}

        <div className={styles.live} aria-live="polite" aria-atomic="true">{announce}</div>

        <Reveal className={styles.flowBlock}>
          <div className={styles.flowHead}>
            {headingLevel === 1 ? <h2 className={styles.flowTitle}>Alur satu pesanan</h2> : <h3 className={styles.flowTitle}>Alur satu pesanan</h3>}
            <p className={styles.flowSubtitle}>Begini pelanggan dan teknisi terhubung dalam satu pesanan.</p>
          </div>

          <div className={styles.flowDesktop}>
            <table className={styles.flowTable}>
              <caption className="visually-hidden">Alur satu pesanan untuk pelanggan dan teknisi</caption>
              <thead>
                <tr>
                  <th scope="col" className={styles.flowCorner}>Peran</th>
                  {ORDER_STAGES.map((s, i) => (
                    <th scope="col" key={s.id} className={styles.flowTh}>
                      <span className={styles.stagePill}>
                        <span className={styles.stageNum} aria-hidden="true">{i + 1}</span>
                        <span className={styles.stageLabel}>{s.label}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={styles.laneHead}>
                    <span className={styles.laneNameCustomer}>Pelanggan</span>
                  </th>
                  {ORDER_STAGES.map((s) => (
                    <td key={s.id} className={styles.flowTd}>
                      <span className={styles.flowCell}>{s.customer}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className={styles.laneHead}>
                    <span className={styles.laneNameTech}>Teknisi</span>
                    {techPostRegAllSoon && <span className={styles.badgeSoonSmall}>Segera hadir</span>}
                  </th>
                  {ORDER_STAGES.map((s) => (
                    <td key={s.id} className={styles.flowTd}>
                      <span className={styles.flowCell}>{s.technician}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <ol className={styles.flowMobile} aria-label="Alur satu pesanan">
            {ORDER_STAGES.map((s, i) => (
              <li key={s.id} className={styles.flowMobileItem}>
                <div className={styles.flowMobileStage}>
                  <span className={styles.stageNum} aria-hidden="true">{i + 1}</span>
                  <span className={styles.stageLabel}>{s.label}</span>
                </div>
                <div className={styles.flowMobileLanes}>
                  <div className={styles.flowMobileLane} data-lane="customer">
                    <span className={styles.flowMobileLaneLabel}>Pelanggan</span>
                    <p className={styles.flowMobileText}>{s.customer}</p>
                  </div>
                  <div className={styles.flowMobileLane} data-lane="technician">
                    <span className={styles.flowMobileLaneLabel}>
                      Teknisi
                      {techPostRegAllSoon && <span className={styles.badgeSoonInline}>Segera hadir</span>}
                    </span>
                    <p className={styles.flowMobileText}>{s.technician}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {techPostRegAllSoon && (
            <p className={styles.flowNote}>Sisi teknisi di aplikasi segera hadir.</p>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}



