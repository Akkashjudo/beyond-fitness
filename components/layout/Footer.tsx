import { ArrowUpRight } from "lucide-react";
import { contact, nav, site } from "@/lib/site";
import { FadeUp } from "@/components/motion";
import { InstagramIcon } from "@/components/ui/Icons";
import { LogoLockup } from "./Logo";

const year = new Date().getFullYear();

const social = [
  { label: "Instagram", href: contact.instagram, icon: InstagramIcon },
  { label: "WhatsApp", href: contact.whatsappHref, icon: null },
  { label: "Dr. Ram Niranjan", href: contact.founderInstagram, icon: null },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[color:var(--color-rule-soft)] bg-void">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 100%, rgba(255,26,110,0.12), transparent 70%)",
        }}
      />

      <div className="shell py-16 lg:py-20">
        <div className="grid gap-x-12 gap-y-12 border-b border-[color:var(--color-rule-soft)] pb-14 lg:grid-cols-12">
          {/* The supplied lockup, at its native proportions. */}
          <FadeUp className="lg:col-span-4">
            <LogoLockup width={188} />
            <p className="mt-7 max-w-[34ch] text-[0.9375rem] leading-relaxed text-ash">
              A doctor-led lifestyle centre in Nungambakkam, Chennai — where
              medicine, nutrition and training are run as one programme.
            </p>
          </FadeUp>

          <FadeUp delay={0.06} className="lg:col-span-2 lg:col-start-6">
            <h2 className="eyebrow text-dim">Explore</h2>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-rule text-[0.9375rem] text-paper/85 transition-colors hover:text-pink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="link-rule text-[0.9375rem] text-paper/85 transition-colors hover:text-pink"
                >
                  Questions
                </a>
              </li>
            </ul>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-2">
            <h2 className="eyebrow text-dim">Reach us</h2>
            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              <li>
                <a
                  href={contact.phoneHref}
                  className="link-rule text-paper/85 transition-colors hover:text-pink"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-paper/85 transition-colors hover:text-pink"
                  >
                    <span className="link-rule">{item.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </FadeUp>

          <FadeUp delay={0.18} className="lg:col-span-3">
            <h2 className="eyebrow text-dim">Visit</h2>
            <address className="mt-6 text-[0.9375rem] leading-relaxed text-paper/85 not-italic">
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.city} {contact.address.postalCode}
            </address>
            <dl className="mt-6 space-y-1 text-[0.875rem]">
              {contact.hours.map((slot) => (
                <div key={slot.days}>
                  <dt className="inline text-paper/70">{slot.days}</dt>
                  <dd className="inline text-dim"> · {slot.time}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>

        {/* Closing brand element. Sized to read, not to decorate: the
            previous ghosted treatment measured 1.3:1 against the background,
            which is texture masquerading as a wordmark. */}
        <div className="overflow-hidden pt-14 pb-2">
          <p className="structural text-[clamp(2rem,8.4vw,7rem)] leading-[0.88] text-paper/85">
            BEYOND <span className="text-pink">LIMIT</span>
          </p>
          <p className="eyebrow mt-4 text-dim">{site.tagline}</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[color:var(--color-rule-soft)] pt-7 text-[0.8125rem] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>Nungambakkam · Chennai</p>
        </div>
      </div>
    </footer>
  );
}
