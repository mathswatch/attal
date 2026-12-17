import { CalendarCheck, HeartHandshake, MessageSquareText, Settings2 } from "lucide-react";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";

const REASONS = [
  {
    icon: HeartHandshake,
    title: "Personal service",
    description:
      "You speak to the same accountant each time, someone who knows your business rather than a call centre.",
  },
  {
    icon: MessageSquareText,
    title: "Clear communication",
    description:
      "No jargon and no assumptions. We explain what we are doing, why it matters and what you need to do.",
  },
  {
    icon: CalendarCheck,
    title: "Deadlines always met",
    description:
      "Returns, filings and payments handled ahead of time, so you are never chasing a date or paying a penalty.",
  },
  {
    icon: Settings2,
    title: "Support tailored to you",
    description:
      "A sole trader does not need the same as a limited company. We shape the service around how you work.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-brand-night py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <Eyebrow tone="dark">Why choose us</Eyebrow>
            <h2 className="mt-6 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl">
              Accounting you can rely on
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/60">
              Good accountancy is quiet: the right things filed at the right time, questions
              answered properly, and no surprises.
            </p>
            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-none border border-white/40 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-brand-navy"
            >
              Get in touch
            </a>
          </Reveal>

          <div className="grid grid-cols-1 border-l border-t border-white/12 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 80}>
                <div className="h-full border-b border-r border-white/12 p-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-brand-blue/50 text-brand-blue">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 font-heading text-xl font-bold tracking-[-0.02em] text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/60">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}