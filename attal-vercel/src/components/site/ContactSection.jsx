import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";

const DETAILS = [
  {
    icon: Phone,
    label: "Phone",
    value: "07708 996171",
    href: "tel:+447708996171",
  },
  {
    icon: Mail,
    label: "Email",
    value: "gaurav@attalacc.uk",
    href: "mailto:gaurav@attalacc.uk",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Kings Head House, 15 London End, Beaconsfield, Buckinghamshire, HP9 2HN",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="bg-brand-grey py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-6 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-brand-navy sm:text-5xl">
            Let&rsquo;s talk about your business
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-brand-ink">
            Tell us a little about what you need and we will come back to you with a clear answer,
            usually within one working day.
          </p>

          <ul className="mt-10 border-t border-brand-navy/15">
            {DETAILS.map(({ icon: Icon, label, value, href }) => (
              <li
                key={label}
                className="flex items-start gap-5 border-b border-brand-navy/15 py-5"
              >
                <Icon className="mt-1 h-5 w-5 shrink-0 text-brand-blue" strokeWidth={1.5} />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1.5 block font-heading text-lg font-semibold tracking-[-0.02em] text-brand-navy transition-colors duration-300 hover:text-brand-blue"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1.5 font-heading text-lg font-semibold tracking-[-0.02em] text-brand-navy">
                      {value}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-start gap-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" strokeWidth={1.5} />
            <p className="text-sm leading-relaxed text-brand-ink">
              Monday to Friday, 9am to 5pm. Leave a message any time and we will get back to you.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}