import { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { submitEnquiry } from "@/lib/server-fns";

const SERVICES = [
  "Annual Statutory Accounts",
  "Corporation Tax Returns",
  "Self Assessment Tax Returns",
  "VAT Registration, Returns & Advice",
  "Bookkeeping & Management Accounts",
  "Payroll Services",
  "Companies House Filings",
  "General Business & Accountancy Advice",
  "Not sure yet",
];

const EMPTY = { name: "", email: "", phone: "", service: "", message: "" };

const inputClass =
  "w-full rounded-none border border-brand-navy/20 bg-white px-4 py-3.5 text-[15px] text-brand-navy placeholder:text-brand-navy/35 transition-colors duration-300 focus:border-brand-navy focus:outline-none focus:ring-1 focus:ring-brand-navy/20";

const labelClass = "mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink";

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please add your name, email and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please check your email address.");
      return;
    }

    setStatus("sending");
    try {
      await submitEnquiry({
        data: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        },
      });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError(
        "Sorry, your enquiry could not be sent. Please email gaurav@attalacc.uk instead."
      );
    }
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start justify-center border border-brand-navy/15 bg-white p-10 lg:p-14">
        <CheckCircle2 className="h-10 w-10 text-brand-blue" strokeWidth={1.4} />
        <h3 className="mt-6 font-heading text-2xl font-bold tracking-[-0.02em] text-brand-navy">
          Thank you, {form.name.split(" ")[0] || "and welcome"}
        </h3>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-brand-ink">
          Your enquiry is with us. We will reply within one working day, usually much sooner.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setStatus("idle");
          }}
          className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue transition-colors duration-300 hover:text-brand-navy"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="border border-brand-navy/15 bg-white p-7 sm:p-10 lg:p-12">
      <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] text-brand-navy">
        Request a free consultation
      </h3>
      <p className="mt-2 text-sm text-brand-ink">
        No obligation, no sales pitch. Just a straightforward conversation.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={update("name")}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update("email")}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone <span className="font-normal normal-case tracking-normal">(optional)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={update("phone")}
              placeholder="Your phone number"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="service" className={labelClass}>
              Service interested in
            </label>
            <div className="relative">
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={update("service")}
                className={`${inputClass} appearance-none pr-10`}
              >
                <option value="">Please choose</option>
                {SERVICES.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-ink" />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={update("message")}
            placeholder="Tell us a little about your business and what you need help with."
            className={`${inputClass} resize-none`}
          />
        </div>

        {error && <p className="bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-3 rounded-none bg-brand-navy px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Send Enquiry"}
          {status !== "sending" && <span aria-hidden="true">&rarr;</span>}
        </button>
        <p className="text-xs leading-relaxed text-brand-ink">
          We only use your details to reply to your enquiry.
        </p>
      </form>
    </div>
  );
}