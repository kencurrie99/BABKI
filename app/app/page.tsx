import type { Metadata } from "next";
import Link from "next/link";
import Demo from "@/components/Demo";

export const metadata: Metadata = {
  title: "Generator — ReplyForge",
  description: "Generate personalized cold emails and follow-up sequences.",
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-rf flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M7 16.5 24.5 8l-6 17-3.7-6.3L7 16.5Z" fill="currentColor" />
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">ReplyForge</span>
          </Link>
          <Link href="/pricing" className="btn-primary !px-4 !py-2">
            Upgrade
          </Link>
        </div>
      </header>

      <main className="container-rf py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Email generator</h1>
          <p className="mt-1 text-sm text-slate-600">
            Generate a personalized cold email and follow-up sequence for any prospect.
          </p>
        </div>
        <Demo />
      </main>
    </div>
  );
}
