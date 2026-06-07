import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PricingCards from "@/components/PricingCards";

export const metadata: Metadata = {
  title: "Pricing — ReplyForge",
  description: "Simple, transparent pricing for AI cold email. Start free, upgrade when it works.",
};

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-slate-200 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-slate-900">
        {q}
        <span className="ml-4 text-slate-400 transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
    </details>
  );
}

export default function PricingPage() {
  return (
    <>
      <Nav />
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="container-rf">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Pricing that pays for itself
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Every plan includes personalized emails, full follow-up sequences, 8 languages, and
              reply-boosting tips. Cancel anytime.
            </p>
          </div>
          <div className="mt-12">
            <PricingCards />
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            All prices in USD, billed monthly. Annual billing saves ~20% — just ask.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-rf max-w-3xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">Pricing FAQ</h2>
          <div className="mt-10">
            <Faq q="Can I try before I pay?" a="Yes. The live demo on the home page is free and needs no account. Generate a real sequence, then pick a plan when you're ready." />
            <Faq q="What counts as an 'AI email'?" a="Each generation produces a first email plus two follow-ups and counts as one credit against your monthly allowance." />
            <Faq q="Can I change plans later?" a="Anytime. Upgrade or downgrade in a click — changes are prorated." />
            <Faq q="Do you offer annual billing?" a="Yes, annual billing saves roughly 20%. Reach out and we'll set you up." />
          </div>
          <div className="mt-12 text-center">
            <Link href="/#demo" className="btn-primary !px-6 !py-3.5 text-base">
              Try the free demo first
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
