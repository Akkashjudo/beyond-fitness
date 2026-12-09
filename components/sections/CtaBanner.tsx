import Image from "next/image";
import { contact, finalCta } from "@/lib/site";
import { FadeUp, LineReveal } from "@/components/motion";
import { Button } from "@/components/ui/Button";

/**
 * The conversion moment. One photograph, one line, two ways forward —
 * a consultation for the ready, a visit for the undecided.
 */
export function CtaBanner() {
  return (
    <section className="grain relative isolate overflow-hidden bg-void">
      <Image
        src="/media/floor-overview.jpg"
        alt=""
        aria-hidden
        fill
        loading="lazy"
        sizes="100vw"
        className="-z-20 object-cover [object-position:50%_52%] opacity-28"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-void/88 via-void/80 to-void/95"
      />

      <div className="shell py-20 lg:py-28">
        <div className="max-w-[46rem]">
          <p className="label flex items-center gap-3 text-pink">
            <span className="inline-block size-1.5 rotate-45 bg-pink" />
            {finalCta.eyebrow}
          </p>
          <h2 className="display mt-6 text-[length:var(--step-h1)] text-chalk">
            {finalCta.headline.map((line, i) => (
              <LineReveal key={line} delay={i * 0.07}>
                {i === 1 ? (
                  <span className="accent text-pink">{line}</span>
                ) : (
                  line
                )}
              </LineReveal>
            ))}
          </h2>
          <FadeUp delay={0.14}>
            <p className="mt-6 max-w-[52ch] text-[length:var(--step-lede)] leading-[1.6] text-ash">
              {finalCta.body}
            </p>
          </FadeUp>
          <FadeUp delay={0.2} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" variant="primary" size="lg" arrow>
              {finalCta.primary}
            </Button>
            <Button
              href={contact.directionsHref}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {finalCta.secondary}
            </Button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
