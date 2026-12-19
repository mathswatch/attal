
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";

const SERVICES = [
  { title: "Annual Statutory Accounts", description: "Year-end accounts for limited companies, prepared and filed on time." },
  { title: "Corporation Tax", description: "Corporation Tax returns prepared and submitted to HMRC." },
  { title: "Self Assessment", description: "Tax returns for sole traders and landlords." },
  { title: "Making Tax Digital (MTD) for Income Tax", description: "Support with Making Tax Digital requirements, digital record keeping and quarterly income tax updates to HMRC." },
  { title: "VAT", description: "Registration, returns and practical advice." },
  { title: "Bookkeeping & Management Accounts", description: "Up to date records and clear figures you can make decisions with." },
  { title: "Payroll Services", description: "Payslips, pensions and RTI submissions handled for you." },
  { title: "Companies House Filings", description: "Confirmation statements and annual filings kept compliant." },
  { title: "Business & Accountancy Advice", description: "Practical advice from a qualified accountant, when you need it." },
];

export default function Services() {
  return (
    <section id="services" className="bg-brand-grey py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow>What we do</Eyebrow>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-heading text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-6xl">
              Services built around your business
            </h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-brand-ink">
              Whether you are a one-person operation or a growing limited company, we cover the
              compliance so you do not have to think about it.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ title, description }, i) => (
            <article
              key={title}
              className="group flex min-h-[230px] flex-col justify-between border border-brand-steel bg-white p-8 transition-colors duration-300 hover:border-brand-navy hover:bg-brand-navy"
            >
              <span className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-brand-blue transition-colors duration-300 group-hover:text-white/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mt-8 font-heading text-2xl font-bold leading-[1.1] tracking-[-0.03em] text-brand-navy transition-colors duration-300 group-hover:text-white">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-ink transition-colors duration-300 group-hover:text-white/75">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
