import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { PortfolioSection } from "@/components/portfolio-section";
import { ResumeSection } from "@/components/resume-section";
import { ServicesSection } from "@/components/services-section";
import { SiteBackground } from "@/components/site-background";

export default function Home() {
  return (
    <>
      <SiteBackground />
      <Header />
      <main className="overflow-x-clip">
        <Hero id="home" />
        <Marquee />
        <AboutSection id="about" />
        <PortfolioSection id="portfolio" />
        <ResumeSection id="resume" />
        <ServicesSection id="services" />
        <ContactSection id="contact" />
      </main>
    </>
  );
}
