import Image from "next/image";
import { contact, site } from "@/lib/site";
import { FadeUp, LineReveal } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Glow";

/**
 * The conversion moment. One photograph, one line, two ways forward —
 * consultation for the ready, a visit for the undecided.
 */
export function CtaBanner() {
  return (
    <section className="grain relative isolate overflow-hidden bg-void">
      <Image
        src="/media/strength-floor.jpg"
        alt=""
        aria-hidden
        fill
        loading="lazy"
        sizes="100vw"
        className="-z-20 object-cover [object-position:50%_45%] opacity-35"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-void/85 via-void/75 to-void/95"
      />
      <Glow at="70% 50%" size="55% 70%" intensity={0.14} />

      <div className="shell py-24 lg:py-36">
        <div className="max-w-[46rem]">
          <p className="eyebrow flex items-center gap-3 text-pink">
            <span className="inline-block size-1.5 rotate-45 bg-pink" />
            Start here
          </p>
          <h2 className="display mt-7 text-[length:var(--step-h1)] text-chalk">
            <LineReveal>Your body deserves more</LineReveal>
            <LineReveal delay={0.08}>
              than a <span className="editorial text-pink">generic plan.</span>
            </LineReveal>
          </h2>
          <FadeUp delay={0.16}>
            <p className="mt-7 max-w-[50ch] text-[length:var(--step-lede)] leading-[1.55] text-ash">
              Book a private consultation with Dr. Ram Niranjan. You will leave
              with a clear reading of where your body actually stands — and a
              plan built from it.
            </p>
          </FadeUp>
          <FadeUp delay={0.24} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" variant="primary" size="lg" arrow>
              Book Your Consultation
            </Button>
            <Button
              href={contact.directionsHref}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {site.name}
            </Button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
