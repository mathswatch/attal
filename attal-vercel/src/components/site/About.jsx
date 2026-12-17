import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1737703638422-2cfa152cdcb7?auto=format&fit=crop&w=1000&h=1250&q=80";

const AUDIENCE = [
  "Owner-managed businesses",
  "Small limited companies",
  "Sole traders",
  "Landlords",
];

export default function About() {
  return (
    <section id="about" className="bg-brand-grey py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal className="order-2 lg:order-1">
          <div className="aspect-[4/5] w-full overflow-hidden">
            <img
              src={ABOUT_IMAGE}
              alt="A laptop on a desk displaying financial charts"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <Eyebrow>About us</Eyebrow>
          <h2 className="mt-6 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[3.4rem]">
            A personal, approachable accountancy practice
          </h2>
          <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-brand-ink">
            <p>
              Attal Accountants was founded by Gaurav Attal FCCA, Principal Accountant, who brings
              over 18 years of accountancy experience across a range of practices and industry,
              including a Top 10 accountancy firm. The practice exists to give small businesses,
              particularly owner-managed businesses and small limited companies, a professional yet
              personal accountancy service.
            </p>
            <p>
              Good accountancy is about more than preparing accounts and filing tax returns. It is
              about building trusted relationships, understanding your business and giving practical
              advice to help you stay compliant, make informed decisions and grow with confidence.
            </p>
            <p>
              Based in Buckinghamshire, we support clients across England, combining cloud-based
              accounting technology and remote working with face-to-face meetings whenever required.
              As an independent practice, you get direct access to an experienced Chartered
              Certified Accountant, clear communication and a service tailored to your business.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-2">
            {AUDIENCE.map((item) => (
              <span
                key={item}
                className="border border-brand-navy/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-navy"
              >
                {item}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-blue transition-colors duration-300 hover:text-brand-navy"
          >
            Talk to us about your business
            <span aria-hidden="true">&rarr;</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}