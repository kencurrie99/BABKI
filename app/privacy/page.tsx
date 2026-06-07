import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — ReplyForge",
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="container-rf max-w-3xl py-16">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">
          Template — review with legal counsel before relying on it in production.
        </p>

        <div className="prose-rf mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">What we collect</h2>
            <p className="mt-2">
              When you use ReplyForge we process the prospect and offer details you enter in order to
              generate emails, and any email address you submit to start a trial or subscribe.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-slate-900">How we use it</h2>
            <p className="mt-2">
              Inputs are sent to our AI provider solely to generate your outreach drafts. We use your
              contact details to set up and support your account. We do not sell your data.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-slate-900">Subprocessors</h2>
            <p className="mt-2">
              We use Anthropic to power AI generation and standard hosting/infrastructure providers.
              Your inputs are transmitted to these providers only as needed to deliver the service.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-slate-900">Your choices</h2>
            <p className="mt-2">
              You can request access to or deletion of your data at any time by contacting us at the
              email address listed on our site.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
