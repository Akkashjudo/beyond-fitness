import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { ProofBand } from "@/components/ui/ProofBand";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Difference } from "@/components/sections/Difference";
import { Method } from "@/components/sections/Method";
import { Founder } from "@/components/sections/Founder";
import { Programmes } from "@/components/sections/Programmes";
import { Philosophy } from "@/components/sections/Philosophy";
import { Facility } from "@/components/sections/Facility";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Contact } from "@/components/sections/Contact";

/**
 * The page is ordered as the visitor's journey, not as a list of features:
 *
 *   discover → why here → how it works → who runs it → what you can do →
 *   what we believe → where → proof → objections → book
 *
 * Section surfaces alternate void → ink → void so each chapter separates from
 * the last without a divider doing the work.
 */
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <ProofBand />
        <Difference />
        <Method />
        <Founder />
        <Programmes />
        <Philosophy />
        <Facility />
        <Testimonials />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
