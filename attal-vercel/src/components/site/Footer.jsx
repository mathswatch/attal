import Logo from "@/components/brand/Logo";

const QUICK_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
];

const SERVICE_LINKS = [
  "Annual Statutory Accounts",
  "Corporation Tax",
  "Self Assessment",
  "VAT Returns & Advice",
  "Bookkeeping & Management Accounts",
  "Payroll Services",
  "Companies House Filings",
  "Making Tax Digital (MTD) for Income Tax",
];

export default function Footer() {
  return (
    <footer className="bg-brand-night text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
          <div>
            <Logo size="md" />
            <p className="mt-7 max-w-xs text-sm leading-relaxed text-white/55">
              Straightforward accounting, tax and compliance support for small businesses, sole
              traders and start-ups across England.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-sky">
              Quick links
            </p>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-sky">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-sky">
              Get in touch
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href="tel:+447708996171"
                  className="transition-colors duration-300 hover:text-white"
                >
                  07708 996171
                </a>
              </li>
              <li>
                <a
                  href="mailto:gaurav@attalacc.uk"
                  className="transition-colors duration-300 hover:text-white"
                >
                  gaurav@attalacc.uk
                </a>
              </li>
              <li className="leading-relaxed">
                Kings Head House
                <br />
                15 London End
                <br />
                Beaconsfield
                <br />
                Buckinghamshire HP9 2HN
              </li>
            </ul>

            <a
              href="#contact"
              className="mt-7 inline-flex rounded-none bg-brand-blue px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-brand-navy"
            >
              Request a free consultation
            </a>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-sky">
                Accounting software
              </p>
              <img
                src="/FreeAgent_Logo_Master_Blue70_RGB.png"
                alt="FreeAgent accounting software"
                className="mt-4 h-auto w-36 object-contain"
              />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/45">
                Supporting clients using FreeAgent accounting software.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs tracking-wide text-white/45">
            © 2026 Attal Accountants
          </p>
          <p className="text-xs tracking-wide text-white/35">
            Accountancy services for UK businesses
          </p>
        </div>
      </div>
    </footer>
  );
}
