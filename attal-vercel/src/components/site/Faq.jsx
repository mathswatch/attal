import { useState } from "react";
import { Plus } from "lucide-react";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How much does an accountant cost?",
    a: "It depends on the size and complexity of your business. After a free consultation we give you a clear fixed quote in writing, so you always know what you will pay.",
  },
  {
    q: "Do you work with sole traders as well as limited companies?",
    a: "Yes. We look after sole traders, landlords, limited companies and start-ups across England.",
  },
  {
    q: "Can you take over from my current accountant?",
    a: "Absolutely. We handle the handover, contact your previous accountant and make sure nothing is missed.",
  },
  {
    q: "What information do I need to get started?",
    a: "Just a few basic details about your business. We will tell you exactly what we need and help you gather it.",
  },
  {
    q: "How quickly will you reply to my enquiry?",
    a: "We aim to reply to every enquiry within one working day.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="border-t border-white/10 bg-brand-navy py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow tone="dark">FAQ</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-heading text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            Questions we are often asked
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-white/15 lg:max-w-4xl">
          {FAQS.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="border-b border-white/15">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                >
                  <span className="font-heading text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
                    {q}
                  </span>
                  <Plus
                    className={cn(
                      "mt-1 h-5 w-5 shrink-0 text-brand-blue transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                    strokeWidth={1.5}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <p className="overflow-hidden pr-10 text-[15px] leading-relaxed text-white/75">
                    <span className="block pb-7">{a}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}