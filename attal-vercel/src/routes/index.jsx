import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import CtaBand from "@/components/site/CtaBand";
import HowItWorks from "@/components/site/HowItWorks";
import Faq from "@/components/site/Faq";
import About from "@/components/site/About";
import WhyUs from "@/components/site/WhyUs";
import ContactSection from "@/components/site/ContactSection";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Attal Accountants | Clear, reliable accounting for your business" },
      {
        name: "description",
        content:
          "Attal Accountants is a UK accountancy practice offering accounts, corporation tax, Self Assessment, VAT, bookkeeping, payroll and business advice for small businesses, sole traders and start-ups.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <About />
        <WhyUs />
        <Faq />
        <CtaBand />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}