import Image from "next/image";
import { contact } from "@/lib/site";
import { FadeUp, LineReveal } from "@/components/motion";
import { Button } from "@/components/ui/Button";

/**
 * The conversion moment. One photograph, one line, two ways forward —
 * consultation for the ready, a visit for the undecided.
 */
export function CtaBanner() {
  return (
    <section className="on-ink grain relative isolate overflow-hidden bg-ink text-on-ink">
      <Image
        src="/media/strength-floor.jpg"
        alt=""
        aria-hidden
        fill
        loading="lazy"
        sizes="100vw"
        className="-z-10 object-cover [object-position:50%_45%] opacity-40"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90"
      />

      <div className="shell py-24 lg:py-36">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-crimson-lift">Start here</p>
          <h2 className="display mt-7 text-[length:var(--step-h1)] text-on-ink">
            <LineReveal>Your body deserves more</LineReveal>
            <LineReveal delay={0.08}>
              than a <span className="italic">generic plan.</span>
            </LineReveal>
          </h2>
          <FadeUp delay={0.16}>
            <p className="mt-7 max-w-[50ch] text-[length:var(--step-lede)] leading-[1.55] text-on-ink/70">
              Book a private consultation with Dr. Ram Niranjan. You will leave
              with a clear reading of where your body actually stands — and a
              plan built from it.
            </p>
          </FadeUp>
          <FadeUp delay={0.24} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" variant="solid-on-ink" size="lg" arrow>
              Book Your Consultation
            </Button>
            <Button
              href={contact.directionsHref}
              variant="outline-on-ink"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Beyond Fitness
            </Button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
