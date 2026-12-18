import { useState, useEffect } from "react";
import Container from "../components/Container/Container.jsx";
import Button from "../components/Button/Button.jsx";
import { SiteBrand } from "../components/SiteHeader/SiteHeader.jsx";
import { CONFIG, buildGoogleFormUrl } from "../config.js";
import { trackEvent } from "../lib/analytics.js";
import {
  MenuIcon,
  CloseIcon,
  CheckCircleIcon,
  ChevronDownIcon,
} from "../components/Icons.jsx";
import logoUrl from "../assets/logo fix svg.png";
import penggunaImage from "../assets/15 – Beranda Pengguna.png";
import teknisiImage from "../assets/61 · Dashboard Penyedia — Gratis.png";
import styles from "./PreRegisterPage.module.css";

const NAV = [
  { label: "Beranda", href: "#beranda" },
  { label: "Layanan", href: "#layanan" },
  { label: "Untuk Teknisi/Penyedia Jasa", href: "#mitra" },
  { label: "FAQ", href: "#faq" },
];

function getInitialRole() {
  if (typeof window === "undefined") return "";

  const p = new URLSearchParams(window.location.search).get("peran");

  if (!p) return "";

  return p.toLowerCase().includes("tekn") ||
    p.toLowerCase().includes("penyedia")
    ? "penyedia"
    : "pengguna";
}

function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function validatePhone(v) {
  const digits = v.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      {children}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function PreRegisterPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [role, setRole] = useState(getInitialRole);
  const [showForm, setShowForm] = useState(() =>
    Boolean(getInitialRole())
  );
  const [roleNotice, setRoleNotice] = useState("");
  const [formNotice, setFormNotice] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    area: "",
    keahlian: "",
    catatan: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  const scrollTo = (e, href) => {
    if (!href.startsWith("#")) return;

    const el = document.getElementById(href.slice(1));

    if (el) {
      e.preventDefault();

      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.pushState(null, "", href);
      setMenuOpen(false);
    }
  };

  const pickRole = (nextRole) => {
    const roleLabel =
      nextRole === "mitra"
        ? "Teknisi/Penyedia Jasa"
        : "Pengguna";

    setRole(nextRole);
    setShowForm(true);
    setErrors({});
    setFormNotice("");

    setRoleNotice(`Formulir ${roleLabel} siap diisi.`);

    trackEvent("pilih_peran_preregister", {
      peran: nextRole,
    });

    const el = document.getElementById("form-pendaftaran");

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const backToRoleSelection = () => {
    setShowForm(false);
    setErrors({});
    setFormNotice("");
    setRoleNotice("");

    const el = document.getElementById("pilih-peran");

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((p) => ({
      ...p,
      [name]: value,
    }));

    setErrors((p) => ({
      ...p,
      [name]: "",
    }));
  };

  const validate = () => {
    const next = {};

    if (!form.nama.trim()) {
      next.nama = "Nama wajib diisi.";
    }

    if (!form.email.trim()) {
      next.email = "Email wajib diisi.";
    } else if (!validateEmail(form.email)) {
      next.email = "Format email tidak valid.";
    }

    if (!form.whatsapp.trim()) {
      next.whatsapp = "Nomor WhatsApp wajib diisi.";
    } else if (!validatePhone(form.whatsapp)) {
      next.whatsapp =
        "Nomor WhatsApp tidak valid (9–15 digit).";
    }

    if (role === "mitra") {
      if (!form.keahlian.trim()) {
        next.keahlian = "Keahlian utama wajib diisi.";
      }

      if (!form.area.trim()) {
        next.area = "Area layanan wajib diisi.";
      }
    }

    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const next = validate();

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    const roleValue =
      role === "mitra"
        ? CONFIG.PERAN_TEKNISI
        : CONFIG.PERAN_PELANGGAN;

    const formUrl = buildGoogleFormUrl(roleValue);

    trackEvent("submit_preregister", {
      peran: role || "pengguna",
    });

    if (!formUrl) {
      setFormNotice(
        "Formulir pendaftaran belum tersedia. URL Google Forms belum diisi."
      );

      return;
    }

    window.open(
      formUrl,
      "_blank",
      "noopener,noreferrer"
    );

    setFormNotice(
      "Google Forms telah dibuka di tab baru. Silakan kirim jawaban di sana."
    );
  };

  return (
    <>
      {/* HEADER */}
      <header
        className={[
          styles.header,
          scrolled ? styles.scrolled : "",
        ].join(" ")}
      >
        <a className={styles.skipLink} href="#konten">
          Lewati ke konten utama
        </a>

        <Container>
          <div className={styles.navBar}>
            <SiteBrand href="index.html" />

            <button
              type="button"
              className={styles.menuToggle}
              aria-label={
                menuOpen ? "Tutup menu" : "Buka menu"
              }
              aria-expanded={menuOpen}
              aria-controls="pre-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            <nav
              id="pre-nav"
              className={[
                styles.nav,
                menuOpen ? styles.navOpen : "",
              ].join(" ")}
              aria-label="Navigasi pre-registration"
            >
              {NAV.map((item) => (
                <a
                  key={item.href}
                  className={styles.navLink}
                  href={item.href}
                  onClick={(e) => scrollTo(e, item.href)}
                >
                  {item.label}
                </a>
              ))}

              <div className={styles.mobileNavCta}>
                <Button
                  href="#pilih-peran"
                  size="sm"
                  fullWidth
                  onClick={(e) =>
                    scrollTo(e, "#pilih-peran")
                  }
                >
                  Daftar Sekarang
                </Button>
              </div>
            </nav>

            <div className={styles.desktopNavCta}>
              <Button
                href="#pilih-peran"
                size="sm"
                onClick={(e) =>
                  scrollTo(e, "#pilih-peran")
                }
              >
                Daftar Sekarang
              </Button>
            </div>
          </div>
        </Container>
      </header>

      <main id="konten">
        {/* HERO */}
        <section
          id="beranda"
          className={styles.hero}
          aria-labelledby="pre-hero-title"
        >
          <Container>
            <p className={styles.badge}>
              <span
                className={styles.badgeDot}
                aria-hidden="true"
              />

              HANDYMANY EARLY ACCESS • BATAM
            </p>

            <div className={styles.heroGrid}>
              <h1
                id="pre-hero-title"
                className={styles.heroTitle}
              >
                Mulai Perjalananmu{" "}

                <span className={styles.accent}>
                  Bersama HandyMany.
                </span>
              </h1>

              <div className={styles.heroSide}>
                <p className={styles.heroLead}>
                  Bergabunglah dengan ekosistem layanan
                  rumah tangga digital di Kota Batam.
                  Temukan solusi kebutuhan rumah atau
                  kembangkan peluang usahamu bersama
                  HandyMany.
                </p>

                <div className={styles.heroMeta}>
                  <span className={styles.metaItem}>
                    <CheckCircleIcon />
                    Early access terbuka
                  </span>

                  <span className={styles.metaItem}>
                    <CheckCircleIcon />
                    Fokus layanan Batam
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* EARLY ACCESS BANNER */}
        <section
          className={styles.bannerSection}
          aria-label="Kampanye early access"
        >
          <Container>
            <div className={styles.banner}>
              <div className={styles.bannerCopy}>
                <p className={styles.bannerEyebrow}>
                  Early Access
                </p>

                <h2 className={styles.bannerTitle}>
                  Jadilah Bagian dari Perjalanan HandyMany!
                </h2>

                <p className={styles.bannerText}>
                  Mulai lebih awal dan temukan peluang baru
                  bersama platform layanan rumah tangga di
                  Batam.
                </p>

                <div className={styles.bannerActions}>
                  <Button
                    onClick={() => pickRole("pengguna")}
                  >
                    Daftar sebagai Pengguna
                  </Button>

                  <Button
                    onClick={() => pickRole("mitra")}
                  >
                    Daftar sebagai Teknisi/Penyedia Jasa
                  </Button>
                </div>
              </div>

              {/* DUA MOCKUP HP SEPERTI HERO */}
              <div className={styles.bannerVisual}>
                <div className={styles.bannerScreenshots}>
                  {/* MOCKUP PENGGUNA */}
                  <div
                    className={`${styles.bannerScreenshot} ${styles.bannerScreenshotUser}`}
                  >
                    <div className={styles.bannerPhone}>
                      <img
                        src={penggunaImage}
                        alt="Tampilan beranda aplikasi HandyMany untuk pengguna"
                      />
                    </div>

                    <span>Pengguna</span>
                  </div>

                  {/* MOCKUP TEKNISI */}
                  <div
                    className={`${styles.bannerScreenshot} ${styles.bannerScreenshotProvider}`}
                  >
                    <div className={styles.bannerPhone}>
                      <img
                        src={teknisiImage}
                        alt="Tampilan dashboard aplikasi HandyMany untuk teknisi atau penyedia jasa"
                      />
                    </div>

                    <span>
                      Teknisi/Penyedia Jasa
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* PILIH PERAN */}
        <section
          id="pilih-peran"
          className={styles.roleSection}
          aria-labelledby="role-title"
        >
          <Container>
            <div className={styles.sectionHeadCenter}>
              <p className="section-label">
                Pilih Jenis Pendaftaran
              </p>

              <h2
                id="role-title"
                className="section-title"
              >
                Gabung Sesuai Kebutuhanmu
              </h2>

              <p className="section-desc">
                Pilih peranmu di HandyMany, lalu isi
                formulir singkat untuk mendapatkan akses awal.
              </p>
            </div>

            <div className={styles.roleGrid}>
              {/* PENGGUNA */}
              <article
                className={[
                  styles.roleCard,
                  role === "pengguna"
                    ? styles.roleCardActive
                    : "",
                ].join(" ")}
              >
                <span className={styles.roleTag}>
                  Pengguna
                </span>

                <h3 className={styles.roleTitle}>
                  Temukan layanan rumah tangga dengan lebih
                  mudah.
                </h3>

                <ul className={styles.roleList}>
                  <li>
                    <CheckCircleIcon />
                    <span>Cari teknisi.</span>
                  </li>

                  <li>
                    <CheckCircleIcon />
                    <span>
                      Lihat profil dan portofolio.
                    </span>
                  </li>

                  <li>
                    <CheckCircleIcon />
                    <span>
                      Temukan layanan sesuai kebutuhan.
                    </span>
                  </li>
                </ul>

                <Button
                  onClick={() => pickRole("pengguna")}
                  fullWidth
                >
                  Gabung sebagai Pengguna
                </Button>
              </article>

              {/* TEKNISI / PENYEDIA JASA */}
              <article
                className={[
                  styles.roleCard,
                  styles.roleCardNavy,
                  role === "mitra"
                    ? styles.roleCardActiveNavy
                    : "",
                ].join(" ")}
              >
                <span className={styles.roleTagLight}>
                  Teknisi/Penyedia Jasa
                </span>

                <h3 className={styles.roleTitleLight}>
                  Kembangkan peluang usahamu bersama
                  HandyMany.
                </h3>

                <ul className={styles.roleListLight}>
                  <li>
                    <CheckCircleIcon />
                    <span>Tampilkan keahlian.</span>
                  </li>

                  <li>
                    <CheckCircleIcon />
                    <span>
                      Bangun profil profesional.
                    </span>
                  </li>

                  <li>
                    <CheckCircleIcon />
                    <span>Jangkau pelanggan baru.</span>
                  </li>
                </ul>

                <Button
                  onClick={() => pickRole("mitra")}
                  fullWidth
                >
                  Gabung sebagai Teknisi/Penyedia Jasa
                </Button>
              </article>
            </div>
          </Container>
        </section>

        {/* FORM PENDAFTARAN */}
        <section
          id="form-pendaftaran"
          className={styles.formSection}
          aria-labelledby="form-title"
        >
          <Container className={styles.formLayout}>
            <div className={styles.formIntro}>
              <p className="section-label">
                Form Pre-Registration
              </p>

              <h2
                id="form-title"
                className="section-title"
              >
                Daftar Lebih Awal
              </h2>

              <p className="section-desc">
                Isi data singkat di bawah ini. Kami akan
                menghubungi kamu saat akses HandyMany siap
                dibuka.
              </p>

              <div className={styles.formNote}>
                <p className={styles.formNoteTitle}>
                  Catatan penting
                </p>

                <p className={styles.formNoteText}>
                  Halaman ini adalah pendaftaran minat awal.
                  Pengiriman data dilakukan melalui Google
                  Forms. Jika formulir belum tersedia, kami
                  akan memberi tahu kamu sebelum melanjutkan.
                </p>
              </div>
            </div>

            <div className={styles.formCard}>
              {!showForm ? (
                <div className={styles.formPlaceholder}>
                  <p className={styles.formPlaceholderTitle}>
                    Pilih jenis akun dulu
                  </p>

                  <p className={styles.formPlaceholderText}>
                    Klik “Gabung sebagai Pengguna” atau
                    “Gabung sebagai Teknisi/Penyedia Jasa”
                    untuk menampilkan formulir yang sesuai.
                  </p>

                  <div
                    className={styles.formPlaceholderActions}
                  >
                    <Button
                      onClick={() => pickRole("pengguna")}
                    >
                      Saya Pengguna
                    </Button>

                    <Button
                      onClick={() => pickRole("mitra")}
                    >
                      Saya Teknisi/Penyedia Jasa
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  className={styles.form}
                  onSubmit={onSubmit}
                  noValidate
                >
                  <div className={styles.formTop}>
                    <div className={styles.formTopRow}>
                      <p className={styles.formRoleLabel}>
                        Jenis akun
                      </p>

                      <button
                        type="button"
                        className={styles.backLink}
                        onClick={backToRoleSelection}
                      >
                        ← Kembali ke pilihan jenis akun
                      </button>
                    </div>

                    <div
                      className={styles.roleSwitch}
                      role="radiogroup"
                      aria-label="Jenis akun"
                    >
                      <label
                        className={[
                          styles.roleSwitchItem,
                          role === "pengguna"
                            ? styles.roleSwitchActive
                            : "",
                        ].join(" ")}
                      >
                        <input
                          type="radio"
                          name="role"
                          checked={role === "pengguna"}
                          onChange={() =>
                            pickRole("pengguna")
                          }
                        />

                        <span>Pengguna</span>
                      </label>

                      <label
                        className={[
                          styles.roleSwitchItem,
                          role === "mitra"
                            ? styles.roleSwitchActive
                            : "",
                        ].join(" ")}
                      >
                        <input
                          type="radio"
                          name="role"
                          checked={role === "mitra"}
                          onChange={() =>
                            pickRole("mitra")
                          }
                        />

                        <span>
                          Teknisi/Penyedia Jasa
                        </span>
                      </label>
                    </div>

                    {roleNotice && (
                      <p
                        className={styles.roleNotice}
                        role="status"
                      >
                        {roleNotice}
                      </p>
                    )}
                  </div>

                  {/* NAMA */}
                  <Field
                    id="nama"
                    label="Nama lengkap"
                    error={errors.nama}
                  >
                    <input
                      id="nama"
                      name="nama"
                      className={styles.input}
                      value={form.nama}
                      onChange={onChange}
                      autoComplete="name"
                      placeholder="Nama lengkap"
                      required
                    />
                  </Field>

                  {/* EMAIL */}
                  <Field
                    id="email"
                    label="Email"
                    error={errors.email}
                  >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={styles.input}
                      value={form.email}
                      onChange={onChange}
                      autoComplete="email"
                      placeholder="nama@email.com"
                      required
                    />
                  </Field>

                  {/* WHATSAPP */}
                  <Field
                    id="whatsapp"
                    label="Nomor WhatsApp"
                    error={errors.whatsapp}
                  >
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      className={styles.input}
                      value={form.whatsapp}
                      onChange={onChange}
                      autoComplete="tel"
                      placeholder="08xxxxxxxxxx"
                      required
                    />
                  </Field>

                  {/* KHUSUS TEKNISI */}
                  {role === "mitra" && (
                    <>
                      <Field
                        id="keahlian"
                        label="Keahlian utama"
                        error={errors.keahlian}
                      >
                        <input
                          id="keahlian"
                          name="keahlian"
                          className={styles.input}
                          value={form.keahlian}
                          onChange={onChange}
                          placeholder="Contoh: AC, listrik, plumbing"
                          required
                        />
                      </Field>

                      <Field
                        id="area"
                        label="Area layanan"
                        error={errors.area}
                      >
                        <input
                          id="area"
                          name="area"
                          className={styles.input}
                          value={form.area}
                          onChange={onChange}
                          placeholder="Contoh: Batam Kota, Lubuk Baja"
                          required
                        />
                      </Field>
                    </>
                  )}

                  {/* CATATAN */}
                  <Field
                    id="catatan"
                    label="Catatan (opsional)"
                  >
                    <textarea
                      id="catatan"
                      name="catatan"
                      className={styles.textarea}
                      value={form.catatan}
                      onChange={onChange}
                      rows="4"
                      placeholder={
                        role === "mitra"
                          ? "Ceritakan singkat layanan yang kamu tawarkan"
                          : "Layanan apa yang paling kamu butuhkan?"
                      }
                    />
                  </Field>

                  <div className={styles.formActions}>
                    <Button type="submit">
                      {role === "mitra"
                        ? "Kirim Minat Teknisi/Penyedia Jasa"
                        : "Kirim Minat Pengguna"}
                    </Button>

                    <p className={styles.formSafe}>
                      Pengiriman data dilakukan melalui Google
                      Forms.
                    </p>
                  </div>
                </form>
              )}

              {formNotice && (
                <div
                  className={styles.result}
                  aria-live="polite"
                >
                  <p className={styles.resultText}>
                    {formNotice}
                  </p>
                </div>
              )}
            </div>
          </Container>
        </section>

        {/* BENEFITS */}
        <section
          id="layanan"
          className={styles.benefitsSection}
          aria-labelledby="benefits-title"
        >
          <Container>
            <div className={styles.benefitsLayout}>
              <div className={styles.benefitsHead}>
                <p className="section-label">
                  Kenapa HandyMany
                </p>

                <h2
                  id="benefits-title"
                  className="section-title"
                >
                  Mengapa Bergabung dengan HandyMany?
                </h2>

                <p className="section-desc">
                  Kami membangun ekosistem layanan rumah
                  tangga yang memudahkan pengguna dan memberi
                  ruang tumbuh bagi penyedia jasa di Batam.
                </p>

                <div
                  className={styles.benefitsVisual}
                  aria-hidden="true"
                >
                  <div className={styles.benefitsVisualCard}>
                    <div className={styles.benefitsVisualTop}>
                      <img
                        src={logoUrl}
                        alt=""
                        width="38"
                        height="38"
                        className={styles.benefitsVisualLogo}
                        aria-hidden="true"
                      />

                      <span
                        className={styles.benefitsVisualName}
                      >
                        HandyMany
                      </span>
                    </div>

                    <div className={styles.benefitsVisualRows}>
                      <div
                        className={styles.benefitsVisualRow}
                      >
                        <span className={styles.bDot} />
                        Profil terverifikasi
                      </div>

                      <div
                        className={styles.benefitsVisualRow}
                      >
                        <span className={styles.bDot} />
                        Portofolio pekerjaan
                      </div>

                      <div
                        className={styles.benefitsVisualRow}
                      >
                        <span className={styles.bDot} />
                        Rating & ulasan
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.benefitsGrid}>
                {[
                  {
                    title: "Platform layanan rumah tangga lokal",
                    desc: "Dibangun untuk kebutuhan warga Batam dengan layanan yang relevan dan dekat.",
                  },
                  {
                    title: "Profil penyedia jasa",
                    desc: "Tampilkan keahlian dan informasi layanan agar mudah ditemukan pelanggan.",
                  },
                  {
                    title: "Portofolio pekerjaan",
                    desc: "Bantu calon pelanggan melihat kualitas kerja sebelum memilih.",
                  },
                  {
                    title: "Rating dan ulasan",
                    desc: "Bangun kepercayaan lewat pengalaman nyata dari pengguna.",
                  },
                  {
                    title: "Pemesanan praktis",
                    desc: "Alur yang sederhana dari mencari layanan sampai menghubungi penyedia jasa.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={styles.benefitItem}
                  >
                    <span className={styles.benefitIcon}>
                      <CheckCircleIcon />
                    </span>

                    <div>
                      <h3 className={styles.benefitTitle}>
                        {item.title}
                      </h3>

                      <p className={styles.benefitDesc}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* MITRA BAND */}
        <section
          id="mitra"
          className={styles.mitraBand}
          aria-labelledby="mitra-band-title"
        >
          <Container className={styles.mitraBandInner}>
            <div>
              <p className={styles.mitraBandLabel}>
                Untuk Teknisi/Penyedia Jasa
              </p>

              <h2
                id="mitra-band-title"
                className={styles.mitraBandTitle}
              >
                Punya keahlian jasa rumah? Tumbuh bersama
                HandyMany.
              </h2>

              <p className={styles.mitraBandText}>
                Daftar lebih awal sebagai teknisi/penyedia
                jasa dan jangkau pelanggan di Batam saat
                platform diluncurkan.
              </p>
            </div>

            <div className={styles.mitraBandAction}>
              <Button onClick={() => pickRole("mitra")}>
                Daftar sebagai Teknisi/Penyedia Jasa
              </Button>
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className={styles.faqSection}
          aria-labelledby="faq-title"
        >
          <Container className={styles.faqLayout}>
            <div className={styles.faqHead}>
              <p className="section-label">FAQ</p>

              <h2
                id="faq-title"
                className="section-title"
              >
                Pertanyaan yang Sering Diajukan
              </h2>

              <p className="section-desc">
                Hal-hal penting seputar pendaftaran awal
                HandyMany.
              </p>
            </div>

            <div className={styles.faqList}>
              {[
                {
                  q: "Apa itu HandyMany?",
                  a: "HandyMany adalah marketplace jasa rumah tangga yang menghubungkan masyarakat dengan penyedia jasa profesional di Kota Batam.",
                },
                {
                  q: "Siapa yang bisa bergabung?",
                  a: "Siapa pun yang membutuhkan layanan rumah tangga, serta teknisi/penyedia jasa yang ingin menawarkan keahlian khususnya di area Batam.",
                },
                {
                  q: "Bagaimana cara mendaftar?",
                  a: "Pilih jenis akun (Pengguna atau Teknisi/Penyedia Jasa), isi data yang diminta, lalu kirim minat melalui Google Forms. Tim HandyMany akan menghubungi saat akses dibuka.",
                },
                {
                  q: "Apakah HandyMany hanya tersedia di Batam?",
                  a: "Iya, saat ini HandyMany hanya tersedia di Kota Batam.",
                },
                {
                  q: "Apakah pendaftaran sudah dibuka?",
                  a: "Yang dibuka saat ini adalah pendaftaran minat (early access). Pendaftaran akun penuh akan dibuka saat platform siap diluncurkan.",
                },
              ].map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    key={item.q}
                    className={[
                      styles.faqItem,
                      isOpen ? styles.faqItemOpen : "",
                    ].join(" ")}
                  >
                    <h3 className={styles.faqHeading}>
                      <button
                        type="button"
                        className={styles.faqTrigger}
                        aria-expanded={isOpen}
                        aria-controls={`pre-faq-${index}`}
                        onClick={() =>
                          setOpenFaq(isOpen ? -1 : index)
                        }
                      >
                        <span>{item.q}</span>

                        <span
                          className={[
                            styles.faqChevron,
                            isOpen
                              ? styles.faqChevronOpen
                              : "",
                          ].join(" ")}
                        >
                          <ChevronDownIcon />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`pre-faq-${index}`}
                      role="region"
                      className={styles.faqPanel}
                      hidden={!isOpen}
                    >
                      <p className={styles.faqAnswer}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <Container className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <img
              src={logoUrl}
              alt=""
              width="38"
              height="38"
              className={styles.footerLogo}
              aria-hidden="true"
            />

            <div>
              <p className={styles.footerName}>
                HandyMany
              </p>

              <p className={styles.footerTag}>
                Home Service Marketplace • Batam
              </p>
            </div>
          </div>

          <p className={styles.footerCopy}>
            © 2026 HandyMany. Semua hak dilindungi.
          </p>
        </Container>
      </footer>
    </>
  );
}