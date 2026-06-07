import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — ReplyForge",
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="container-rf max-w-3xl py-16">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Terms of Service</h1>
        <p className="mt-2 text-sm text-slate-500">
          Template — review with legal counsel before relying on it in production.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">Acceptable use</h2>
            <p className="mt-2">
              ReplyForge is a tool for legitimate B2B outreach. You agree to comply with applicable
              anti-spam and data-protection laws (such as CAN-SPAM, GDPR, and CASL), to email only
              people you have a lawful basis to contact, and to honor opt-outs.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-slate-900">Your content</h2>
            <p className="mt-2">
              You are responsible for the prospect information you enter and the emails you send. You
              retain ownership of your content; we generate drafts at your direction.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-slate-900">Service &amp; billing</h2>
            <p className="mt-2">
              Paid plans renew monthly until cancelled. AI output is generated automatically and may
              require review before sending. The service is provided &quot;as is&quot; without warranties.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-slate-900">Limitation of liability</h2>
            <p className="mt-2">
              To the maximum extent permitted by law, ReplyForge is not liable for indirect or
              consequential damages arising from use of the service.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
