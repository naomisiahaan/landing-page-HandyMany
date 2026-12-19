import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter/SiteFooter.jsx";
import AppShowcaseSection, { TechnicianJoinCard } from "../components/AppShowcaseSection/AppShowcaseSection.jsx";
import ClosingCta from "../components/ClosingCta/ClosingCta.jsx";
import styles from "./AppPage.module.css";

export default function AppPage() {
  const [showTechnicianCard, setShowTechnicianCard] = useState(
    () => window.location.hash === "#teknisi",
  );

  useEffect(() => {
    const onHash = () => setShowTechnicianCard(window.location.hash === "#teknisi");
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <>
      <SiteHeader crossPage activeHref="#peran" ctaToForm />
      <main id="konten" className={styles.page}>
        <div className={styles.breadcrumbWrap}>
          <nav className={styles.breadcrumb} aria-label="Remah roti">
            <a className={styles.breadcrumbLink} href="index.html">Beranda</a>
            <span className={styles.sep} aria-hidden="true">&gt;</span>
            <span aria-current="page">Isi Aplikasi</span>
          </nav>
        </div>
        {showTechnicianCard && (
          <div className={styles.technicianJoinWrap}>
            <TechnicianJoinCard />
          </div>
        )}
        <AppShowcaseSection standalone sectionId="isi-aplikasi" headingLevel={1} showAliases={false} />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
