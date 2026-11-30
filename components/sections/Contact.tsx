import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, site } from "@/lib/site";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InstagramIcon } from "@/components/ui/Icons";
import { Glow } from "@/components/ui/Glow";
import { ContactForm } from "./ContactForm";

const channels = [
  {
    icon: Phone,
    label: "Call",
    value: contact.phoneDisplay,
    href: contact.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message the team",
    href: contact.whatsappHref,
    external: true,
  },
  {
    icon: MapPin,
    label: "Visit",
    value: `${contact.address.line1}, ${contact.address.line2}, ${contact.address.city} ${contact.address.postalCode}`,
    href: contact.directionsHref,
    external: true,
    note: "Get directions",
  },
  {
    icon: InstagramIcon,
    label: "Follow",
    value: contact.instagramHandle,
    href: contact.instagram,
    external: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="section-y relative isolate overflow-hidden bg-ink"
    >
      <Glow at="85% 20%" size="45% 55%" intensity={0.1} />

      <div className="shell">
        <SectionHeader
          index="08"
          eyebrow="Book · Call · Visit"
          title={[
            "Start with a",
            <>
              <span className="editorial text-pink">conversation.</span>
            </>,
          ]}
          lede="Tell us what you're working towards and we'll take it from there — usually within 15 minutes during opening hours."
        />

        <div className="mt-14 grid gap-x-16 gap-y-14 lg:mt-20 lg:grid-cols-12">
          {/* Channels */}
          <div className="lg:col-span-5">
            <ul>
              {channels.map((channel, i) => {
                const Icon = channel.icon;
                return (
                  <FadeUp
                    key={channel.label}
                    as="li"
                    delay={i * 0.05}
                    className="border-t border-[color:var(--color-rule-soft)] first:border-t-0"
                  >
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-start gap-5 py-6"
                    >
                      <span
                        aria-hidden
                        className="flex size-10 shrink-0 items-center justify-center border border-[color:var(--color-rule)] text-pink transition-colors duration-400 group-hover:border-pink group-hover:bg-pink group-hover:text-white"
                      >
                        <Icon className="size-[1.0625rem]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow block text-dim">
                          {channel.label}
                        </span>
                        <span className="mt-2 block text-[0.9375rem] leading-relaxed text-paper">
                          <span className="link-rule">{channel.value}</span>
                        </span>
                        {/* Always visible: on touch there is no hover, and
                            this is the cue that the address is tappable. */}
                        {channel.note ? (
                          <span className="eyebrow mt-2 block text-pink opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                            {channel.note} →
                          </span>
                        ) : null}
                      </span>
                    </a>
                  </FadeUp>
                );
              })}

              <FadeUp
                as="li"
                delay={0.2}
                className="flex items-start gap-5 border-t border-[color:var(--color-rule-soft)] py-6"
              >
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center border border-[color:var(--color-rule)] text-pink"
                >
                  <Clock className="size-[1.0625rem]" />
                </span>
                <div>
                  <span className="eyebrow block text-dim">Hours</span>
                  <dl className="mt-2 space-y-1">
                    {contact.hours.map((slot) => (
                      <div key={slot.days} className="text-[0.9375rem]">
                        <dt className="inline text-paper">{slot.days}</dt>
                        <dd className="inline text-dim"> · {slot.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </FadeUp>
            </ul>
          </div>

          {/* Form */}
          <FadeUp delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="panel p-6 lg:p-8">
              <h3 className="display text-[length:var(--step-h3)] text-chalk">
                Request a consultation
              </h3>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Map */}
        <FadeUp delay={0.1} className="mt-16 lg:mt-20">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[color:var(--color-rule-soft)] bg-carbon sm:aspect-[21/9]">
            <iframe
              src={contact.mapEmbed}
              title={`${site.name} on Google Maps — Nungambakkam, Chennai`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              // Google serves no dark tiles to a plain embed, so the frame is
              // inverted and hue-rotated back: roads and labels stay legible
              // and the panel stops being a white hole in a black page.
              className="absolute inset-0 h-full w-full"
              style={{
                filter:
                  "invert(92%) hue-rotate(180deg) brightness(0.92) contrast(0.92) saturate(0.7)",
              }}
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
