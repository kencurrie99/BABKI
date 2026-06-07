import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-rf py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M7 16.5 24.5 8l-6 17-3.7-6.3L7 16.5Z" fill="currentColor" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-slate-900">ReplyForge</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              AI cold emails that get replies. Personalized outreach and follow-up sequences in seconds.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Product</h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link href="/#demo" className="text-slate-600 hover:text-slate-900">Live demo</Link></li>
                <li><Link href="/#features" className="text-slate-600 hover:text-slate-900">Features</Link></li>
                <li><Link href="/pricing" className="text-slate-600 hover:text-slate-900">Pricing</Link></li>
                <li><Link href="/app" className="text-slate-600 hover:text-slate-900">Open app</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Company</h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link href="/#faq" className="text-slate-600 hover:text-slate-900">FAQ</Link></li>
                <li><Link href="/privacy" className="text-slate-600 hover:text-slate-900">Privacy</Link></li>
                <li><Link href="/terms" className="text-slate-600 hover:text-slate-900">Terms</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Get started</h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link href="/#demo" className="text-slate-600 hover:text-slate-900">Generate an email</Link></li>
                <li><Link href="/pricing" className="text-slate-600 hover:text-slate-900">Start free trial</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} ReplyForge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
