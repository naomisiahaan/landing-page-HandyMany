import SiteHeader from "../components/SiteHeader/SiteHeader.jsx";
import Hero from "../components/Hero/Hero.jsx";
import ServicesSection from "../components/ServicesSection/ServicesSection.jsx";
import HowItWorks from "../components/HowItWorks/HowItWorks.jsx";
import ScreenshotsSection from "../components/ScreenshotsSection/ScreenshotsSection.jsx";
import AudienceSection from "../components/AudienceSection/AudienceSection.jsx";
import FaqSection from "../components/FaqSection/FaqSection.jsx";
import ClosingCta from "../components/ClosingCta/ClosingCta.jsx";
import SiteFooter from "../components/SiteFooter/SiteFooter.jsx";

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <ServicesSection />
        <HowItWorks />
        <ScreenshotsSection />
        <AudienceSection />
        <FaqSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
