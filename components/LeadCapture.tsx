"use client";

import { useState } from "react";

type Props = {
  label: string;
  plan?: string;
  source: string;
  /** If provided (e.g. a Stripe Payment Link), the button links straight to checkout. */
  checkoutUrl?: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function LeadCapture({
  label,
  plan,
  source,
  checkoutUrl,
  variant = "primary",
  className = "",
}: Props) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const btnClass = `${variant === "primary" ? "btn-primary" : "btn-secondary"} ${className}`;

  // When a checkout URL is configured, skip the form and send buyers to Stripe.
  if (checkoutUrl) {
    return (
      <a href={checkoutUrl} className={btnClass} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, plan, source }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <>
      <button type="button" className={btnClass} onClick={() => setOpen(true)}>
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {status === "done" ? (
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">You&apos;re on the list 🎉</h3>
                <p className="mt-1 text-sm text-slate-600">
                  We&apos;ll be in touch at <span className="font-medium">{email}</span> with your access details.
                </p>
                <button className="btn-primary mt-5 w-full" onClick={() => setOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="mb-1 flex items-start justify-between">
                  <h3 className="text-lg font-bold text-slate-900">
                    {plan ? `Start your ${plan} trial` : "Start your free trial"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="text-slate-400 hover:text-slate-600"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
                <p className="mb-4 text-sm text-slate-600">
                  Drop your work email and we&apos;ll set you up. No credit card needed.
                </p>
                <input
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="field-input"
                />
                {status === "error" && <p className="mt-2 text-sm text-red-600">{error}</p>}
                <button type="submit" className="btn-primary mt-4 w-full" disabled={status === "loading"}>
                  {status === "loading" ? "Submitting…" : "Get access"}
                </button>
                <p className="mt-3 text-center text-xs text-slate-400">
                  We&apos;ll only use your email to set up your account.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
