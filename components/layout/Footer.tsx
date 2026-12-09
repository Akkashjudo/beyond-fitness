import { ArrowUpRight } from "lucide-react";
import { contact, nav, site } from "@/lib/site";
import { FadeUp } from "@/components/motion";
import { LogoLockup } from "./Logo";

const year = new Date().getFullYear();

const social = [
  { label: "Instagram", href: contact.instagram },
  { label: "WhatsApp", href: contact.whatsappHref },
  { label: "Dr. Ram Niranjan", href: contact.founderInstagram },
];

/**
 * Four columns, one rule, one legal line.
 *
 * The previous footer showed the logo lockup AND a giant text wordmark
 * repeating the same two words directly beneath it. The lockup is the real
 * artwork, so the text version went.
 */
export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-rule-soft)] bg-void">
      <div className="shell py-14 lg:py-16">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <FadeUp className="lg:col-span-4">
            <LogoLockup width={164} />
            <p className="mt-6 max-w-[34ch] text-[0.9375rem] leading-relaxed text-ash">
              A doctor-led lifestyle centre in Nungambakkam, Chennai, where
              medicine, nutrition and training are run as one programme.
            </p>
          </FadeUp>

          <FadeUp delay={0.05} className="lg:col-span-2 lg:col-start-6">
            <h2 className="label text-dim">Explore</h2>
            <ul className="mt-5 space-y-2.5">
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

          <FadeUp delay={0.1} className="lg:col-span-2">
            <h2 className="label text-dim">Reach us</h2>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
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

          <FadeUp delay={0.15} className="lg:col-span-3">
            <h2 className="label text-dim">Visit</h2>
            <address className="mt-5 text-[0.9375rem] leading-relaxed text-paper/85 not-italic">
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.city} {contact.address.postalCode}
            </address>
            <dl className="mt-5 space-y-1 text-[0.875rem]">
              {contact.hours.map((slot) => (
                <div key={slot.days}>
                  <dt className="inline text-paper/70">{slot.days}</dt>
                  <dd className="inline text-dim"> · {slot.time}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[color:var(--color-rule-soft)] pt-6 text-[0.8125rem] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>
            {site.tagline} · Nungambakkam, Chennai
          </p>
        </div>
      </div>
    </footer>
  );
}
