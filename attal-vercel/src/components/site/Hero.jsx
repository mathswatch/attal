import Eyebrow from "@/components/site/Eyebrow";
import HeroBackground from "@/components/site/HeroBackground";

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1791637262545-a01248b60776?auto=format&fit=crop&w=2400&q=80",
    alt: "The City of London skyline above the River Thames",
  },
  {
    src: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2400&q=80",
    alt: "Aerial view of the London skyline by day",
  },
  {
    src: "https://images.unsplash.com/photo-1768402873162-bc882403ec03?auto=format&fit=crop&w=2400&q=80",
    alt: "Modern London skyscrapers at sunrise",
  },
  {
    src: "https://images.unsplash.com/photo-1712873068978-eb0cb20d1b62?auto=format&fit=crop&w=2400&q=80",
    alt: "The City of London lit up at night",
  },
];

const CREDENTIALS = ["Limited companies", "Sole traders", "Start-ups"];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-brand-navy">
      <HeroBackground slides={HERO_SLIDES} />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-20 pt-32 lg:px-10 lg:pb-28 lg:pt-40">
        <div className="reveal max-w-4xl">
          <Eyebrow tone="white">UK accountancy for businesses</Eyebrow>

          <h1 className="mt-8 font-heading text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white">
            Accountancy
            <br />
            Done Properly.
          </h1>

          <p className="mt-8 max-w-[520px] text-base leading-relaxed text-white/90 sm:text-lg">
            Clear, reliable accounting for UK businesses. We take care of the accounts, tax and
            compliance, so you can get on with growing your business.
          </p>

          <div className="mt-11 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-9">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-none border border-white px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:bg-white hover:text-brand-navy"
            >
              Request a free consultation
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="#services"
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 transition-colors duration-300 hover:text-white"
            >
              Explore services
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-7">
            {CREDENTIALS.map((item) => (
              <span
                key={item}
                className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/90"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}