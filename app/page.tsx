import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Demo from "@/components/Demo";
import PricingCards from "@/components/PricingCards";
import LeadCapture from "@/components/LeadCapture";

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div className="relative card">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
        {n}
      </div>
      <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
    </div>
  );
}

function Feature({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="card">
      <div className="text-2xl">{icon}</div>
      <h3 className="mt-3 text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
    </div>
  );
}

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

export default function Home() {
  return (
    <>
      <Nav />

      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-brand-600 via-indigo-500 to-emerald-500 opacity-25 blur-3xl" />
        <div className="container-rf relative py-20 text-center md:py-28">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Powered by Claude — outreach that sounds human
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">
            AI cold emails that <span className="gradient-text">actually get replies</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            ReplyForge turns a few details about your prospect into a personalized cold email and a
            full follow-up sequence — in seconds. Book more meetings without sounding like a robot.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="#demo" className="btn-primary !px-6 !py-3.5 text-base">
              Try the live demo — free
            </Link>
            <Link href="/pricing" className="btn-secondary !border-white/20 !bg-white/5 !px-6 !py-3.5 text-base !text-white hover:!bg-white/10">
              See pricing
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-400">No sign-up to try · 8 languages · Works on any inbox</p>
        </div>
      </section>

      {/* ---------------- Demo ---------------- */}
      <section id="demo" className="bg-slate-50 py-20 md:py-24">
        <div className="container-rf">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Write your next cold email right now
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              No account needed. Fill in the prospect details and watch ReplyForge draft a sequence
              you&apos;d actually send.
            </p>
          </div>
          <div className="mt-10">
            <Demo />
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section id="how" className="py-20 md:py-24">
        <div className="container-rf">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              From prospect to pipeline in three steps
            </h2>
            <p className="mt-3 text-lg text-slate-600">No prompt-engineering. No blank-page paralysis.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Step n={1} title="Drop in the details" body="Paste the prospect's company, role, and a trigger you spotted — a raise, a hire, a launch." />
            <Step n={2} title="ReplyForge writes the sequence" body="Get a punchy first email plus two follow-ups, each adding a new angle, tuned to your tone and language." />
            <Step n={3} title="Copy, send, book meetings" body="One-click copy into your inbox or sequencer. Personalized at scale, without the busywork." />
          </div>
        </div>
      </section>

      {/* ---------------- Features ---------------- */}
      <section id="features" className="bg-slate-50 py-20 md:py-24">
        <div className="container-rf">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Everything you need to send outreach that converts
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon="🎯" title="Real personalization" body="Every email opens with a specific, researched line — not a generic 'I hope this finds you well'." />
            <Feature icon="🔁" title="Full follow-up sequences" body="A first touch plus timed follow-ups that add value instead of just 'bumping this up'." />
            <Feature icon="🌍" title="8 languages" body="Sell into any market. Generate native-sounding emails in English, Spanish, German, Russian and more." />
            <Feature icon="🎨" title="Your tone, your voice" body="Friendly, direct, witty, formal — pick a tone and ReplyForge matches it consistently." />
            <Feature icon="💡" title="Reply-boosting tips" body="Each draft comes with specific suggestions to lift your reply rate for that exact prospect." />
            <Feature icon="⚡" title="Seconds, not hours" body="What takes a rep 15 minutes per prospect takes ReplyForge a few seconds. Scale outreach without scaling headcount." />
          </div>
        </div>
      </section>

      {/* ---------------- Results band ---------------- */}
      <section className="bg-slate-950 py-16">
        <div className="container-rf">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <div className="text-4xl font-extrabold text-white">3-touch</div>
              <p className="mt-1 text-sm text-slate-400">sequences generated in one click</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white">~10 sec</div>
              <p className="mt-1 text-sm text-slate-400">to a ready-to-send email</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white">8</div>
              <p className="mt-1 text-sm text-slate-400">languages out of the box</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Testimonials (illustrative — replace with your own) ---------------- */}
      <section className="py-20 md:py-24">
        <div className="container-rf">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Built for the people doing the outreach
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { quote: "It writes the first line I always struggle with — the one that proves I actually did my research.", who: "Account Executive, B2B SaaS" },
              { quote: "We went from one rep writing emails all morning to the whole team shipping sequences before coffee.", who: "Head of Sales, Agency" },
              { quote: "The follow-ups don't sound like follow-ups. That's the part that gets me replies.", who: "Founder, early-stage startup" },
            ].map((t, i) => (
              <figure key={i} className="card">
                <div className="text-brand-500" aria-hidden>★★★★★</div>
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t.who}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Pricing ---------------- */}
      <section id="pricing" className="bg-slate-50 py-20 md:py-24">
        <div className="container-rf">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Simple pricing that pays for itself
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              One booked meeting usually covers the month. Start free, upgrade when it&apos;s working.
            </p>
          </div>
          <div className="mt-12">
            <PricingCards />
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            Need something custom?{" "}
            <Link href="/pricing" className="font-semibold text-brand-600 hover:text-brand-500">
              See full pricing details →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section id="faq" className="py-20 md:py-24">
        <div className="container-rf max-w-3xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-10">
            <Faq q="Do my emails sound generic or AI-written?" a="No. ReplyForge is built to open with a specific, researched line and to follow proven cold-email best practices: short, one clear ask, no buzzwords. The goal is an email that reads like you wrote it after doing your homework." />
            <Faq q="Can I use it for languages other than English?" a="Yes — generate native-sounding emails in 8 languages including Spanish, German, French, Russian, Portuguese, Italian and Dutch. Just pick the language in the generator." />
            <Faq q="Does it send the emails for me?" a="ReplyForge writes the sequence and lets you copy it in one click into your inbox or sending tool (e.g. Gmail, Outlook, Instantly, Smartlead). Sending stays in your existing stack so deliverability is in your control." />
            <Faq q="What does it cost to run?" a="Plans start at $49/mo. Most users find a single booked meeting more than covers the subscription — the math works fast for outbound teams." />
            <Faq q="Is there a free way to try it?" a="Yes — the live demo on this page is free and needs no account. Try it with a real prospect right now." />
          </div>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="bg-brand-600">
        <div className="container-rf py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Your next reply is one email away
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-brand-100">
            Generate a personalized cold email in seconds. Start free — no credit card.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="#demo" className="btn-secondary !bg-white !px-6 !py-3.5 text-base !text-brand-700">
              Try the live demo
            </Link>
            <LeadCapture
              label="Start free trial"
              source="home-final-cta"
              variant="secondary"
              className="!border-white/30 !bg-brand-700 !px-6 !py-3.5 text-base !text-white hover:!bg-brand-800"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
