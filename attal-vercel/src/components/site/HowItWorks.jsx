import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";

const STEPS = [
  { title: "Free consultation", text: "A relaxed chat about your business and what you need." },
  { title: "Clear quote", text: "A fixed, written price with no surprises later on." },
  { title: "We get to work", text: "We take over the paperwork and keep you informed." },
  { title: "Ongoing support", text: "Friendly advice all year, not just at deadline time." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-brand-night py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow tone="dark">How it works</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-heading text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            Getting started is simple
          </h2>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map(({ title, text }, i) => (
            <Reveal key={title} delay={i * 90}>
              <li className="border-t border-brand-blue pt-7">
                <span className="block font-heading text-6xl font-extrabold leading-none tracking-[-0.05em] text-brand-blue lg:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-heading text-xl font-bold tracking-[-0.02em] text-white">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}