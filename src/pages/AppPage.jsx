import SiteHeader from "../components/SiteHeader/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter/SiteFooter.jsx";
import AppShowcaseSection from "../components/AppShowcaseSection/AppShowcaseSection.jsx";
import styles from "./AppPage.module.css";

export default function AppPage() {
  return (
    <>
      <SiteHeader crossPage activeHref="#peran" ctaToForm />
      <main id="konten" className={styles.page}>
        <div className={styles.breadcrumbWrap}>
          <nav className={styles.breadcrumb} aria-label="Remah roti">
            <a className={styles.breadcrumbLink} href="index.html">Beranda</a>
            <span className={styles.sep} aria-hidden="true">›</span>
            <span aria-current="page">Isi Aplikasi</span>
          </nav>
        </div>
        <AppShowcaseSection standalone sectionId="isi-aplikasi" headingLevel={1} showAliases={false} />
        <div className={styles.backWrap}>
          <a className={styles.backLink} href="index.html#peran">Kembali ke beranda</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
