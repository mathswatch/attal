export default function CtaBand() {
  return (
    <section className="w-full bg-[linear-gradient(105deg,#2A6AA8_0%,#0A0B4F_100%)] py-20 lg:py-24">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-9 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
            Not sure which service you need? Let&rsquo;s talk it through.
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80">
            Book a free, no-obligation consultation. We will listen to where you are now and tell
            you plainly what needs doing next.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center gap-3 rounded-none border border-white px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:bg-white hover:text-brand-navy"
        >
          Request a free consultation
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}