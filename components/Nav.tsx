import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
        <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M7 16.5 24.5 8l-6 17-3.7-6.3L7 16.5Z" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-slate-900">ReplyForge</span>
    </Link>
  );
}

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur">
      <nav className="container-rf flex h-16 items-center justify-between">
        <Logo />
        <div className="hidden items-center gap-7 md:flex">
          <Link href="/#how" className="text-sm font-medium text-slate-600 hover:text-slate-900">How it works</Link>
          <Link href="/#features" className="text-sm font-medium text-slate-600 hover:text-slate-900">Features</Link>
          <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">Pricing</Link>
          <Link href="/#faq" className="text-sm font-medium text-slate-600 hover:text-slate-900">FAQ</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/app" className="hidden text-sm font-semibold text-slate-700 hover:text-slate-900 sm:block">
            Sign in
          </Link>
          <Link href="/#demo" className="btn-primary !px-4 !py-2">Try it free</Link>
        </div>
      </nav>
    </header>
  );
}
