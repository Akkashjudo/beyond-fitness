import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, contactSection, site } from "@/lib/site";
import { FadeUp } from "@/components/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InstagramIcon } from "@/components/ui/Icons";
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
    <section id="contact" className="section-y bg-ink">
      <div className="shell">
        <SectionHeader
          index="08"
          eyebrow={contactSection.eyebrow}
          title={[
            contactSection.headline[0],
            <span key="accent" className="accent text-pink">
              {contactSection.headline[1]}
            </span>,
          ]}
          lede={contactSection.lede}
        />

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul>
              {channels.map((channel, i) => {
                const Icon = channel.icon;
                return (
                  <FadeUp
                    key={channel.label}
                    as="li"
                    delay={i * 0.04}
                    className="border-t border-[color:var(--color-rule-soft)] first:border-t-0"
                  >
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-start gap-5 py-5"
                    >
                      <span
                        aria-hidden
                        className="flex size-10 shrink-0 items-center justify-center border border-[color:var(--color-rule)] text-pink transition-colors duration-400 group-hover:border-pink group-hover:bg-pink group-hover:text-white"
                      >
                        <Icon className="size-[1.0625rem]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="label block text-dim">
                          {channel.label}
                        </span>
                        <span className="mt-2 block text-[0.9375rem] leading-relaxed text-paper">
                          <span className="link-rule">{channel.value}</span>
                        </span>
                        {channel.note ? (
                          <span className="label mt-2 block text-pink opacity-80 transition-opacity duration-300 group-hover:opacity-100">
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
                delay={0.18}
                className="flex items-start gap-5 border-t border-[color:var(--color-rule-soft)] py-5"
              >
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center border border-[color:var(--color-rule)] text-pink"
                >
                  <Clock className="size-[1.0625rem]" />
                </span>
                <div>
                  <span className="label block text-dim">Hours</span>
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

          <FadeUp delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <div className="panel p-6 lg:p-8">
              <h3 className="display text-[length:var(--step-h3)] text-chalk">
                {contactSection.formTitle}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-ash">
                No obligation. We will come back to you with a time.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.08} className="mt-14 lg:mt-18">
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
