import { contact, nav } from "@/lib/site";
import { FadeUp } from "@/components/motion";
import { LogoMark } from "./Logo";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="on-ink bg-ink text-on-ink">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-x-12 gap-y-12 border-b border-[color:var(--color-rule-ink)] pb-14 lg:grid-cols-12">
          <FadeUp className="lg:col-span-4">
            <LogoMark className="size-11" />
            <p className="mt-7 max-w-[34ch] text-[0.9375rem] leading-relaxed text-on-ink-mute">
              A doctor-led lifestyle centre in Nungambakkam, Chennai — where
              medicine, nutrition and training are run as one programme.
            </p>
          </FadeUp>

          <FadeUp delay={0.06} className="lg:col-span-2 lg:col-start-6">
            <h2 className="eyebrow text-on-ink-mute">Explore</h2>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-rule text-[0.9375rem] text-on-ink/85 transition-colors hover:text-on-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="link-rule text-[0.9375rem] text-on-ink/85 transition-colors hover:text-on-ink"
                >
                  Questions
                </a>
              </li>
            </ul>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-2">
            <h2 className="eyebrow text-on-ink-mute">Reach us</h2>
            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              <li>
                <a
                  href={contact.phoneHref}
                  className="link-rule text-on-ink/85 transition-colors hover:text-on-ink"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-rule text-on-ink/85 transition-colors hover:text-on-ink"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-rule text-on-ink/85 transition-colors hover:text-on-ink"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={contact.founderInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-rule text-on-ink/85 transition-colors hover:text-on-ink"
                >
                  Dr. Ram Niranjan
                </a>
              </li>
            </ul>
          </FadeUp>

          <FadeUp delay={0.18} className="lg:col-span-3">
            <h2 className="eyebrow text-on-ink-mute">Visit</h2>
            <address className="mt-6 text-[0.9375rem] leading-relaxed text-on-ink/85 not-italic">
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.city} {contact.address.postalCode}
            </address>
          </FadeUp>
        </div>

        {/* Closing brand element. Sized to read, not to decorate: a ghosted
            version of this measured 1.3:1 against the ink, which is texture
            masquerading as a wordmark. */}
        <div className="overflow-hidden pt-14 pb-2">
          <p className="structural text-[clamp(1.875rem,7vw,6rem)] leading-[0.9] text-on-ink/80">
            Beyond Fitness
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[color:var(--color-rule-ink)] pt-7 text-[0.8125rem] text-on-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Beyond Fitness Lifestyle Centre. All rights reserved.
          </p>
          <p>Nungambakkam · Chennai</p>
        </div>
      </div>
    </footer>
  );
}
