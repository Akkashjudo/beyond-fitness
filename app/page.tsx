import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { Marquee } from "@/components/ui/Marquee";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Difference } from "@/components/sections/Difference";
import { Method } from "@/components/sections/Method";
import { Founder } from "@/components/sections/Founder";
import { Training } from "@/components/sections/Training";
import { Statement } from "@/components/sections/Statement";
import { Facility } from "@/components/sections/Facility";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Contact } from "@/components/sections/Contact";

/**
 * Information architecture, ordered as a persuasion sequence rather than as a
 * copy of the old page:
 *   discover → understand → trust → desire → enquire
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
        <Marquee />
        <Difference />
        <Method />
        <Founder />
        <Training />
        <Statement />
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
