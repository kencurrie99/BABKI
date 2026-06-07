"use client";

import { useState } from "react";

type EmailBlock = { subject: string; body: string };
type Result = {
  email: EmailBlock;
  followUps: { day: number; subject: string; body: string }[];
  tips: string[];
};

const EXAMPLE = {
  prospectName: "Sarah Chen",
  prospectCompany: "Acme Analytics",
  prospectRole: "VP of Sales",
  context: "just raised a Series B and is hiring 10 new account executives",
  yourName: "Alex",
  yourCompany: "ReplyForge",
  offer: "an AI tool that writes personalized cold emails that get 3x more replies",
  cta: "a quick 15-minute call this week",
  tone: "Friendly, professional",
  language: "English",
};

const TONES = ["Friendly, professional", "Direct & punchy", "Warm & casual", "Formal & polished", "Witty"];
const LANGUAGES = ["English", "Russian", "Spanish", "German", "French", "Portuguese", "Italian", "Dutch"];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="rounded-lg px-2.5 py-1 text-xs font-semibold text-brand-600 transition hover:bg-brand-50"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

function EmailCard({
  label,
  subject,
  body,
}: {
  label: string;
  subject: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
        <CopyButton text={`Subject: ${subject}\n\n${body}`} />
      </div>
      <div className="px-4 py-3">
        <p className="text-sm font-semibold text-slate-900">
          <span className="text-slate-400">Subject:</span> {subject}
        </p>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{body}</p>
      </div>
    </div>
  );
}

export default function Demo() {
  const [form, setForm] = useState({ ...EXAMPLE });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState("");

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Generation failed.");
      setResult(data.result);
      setNotice(data.notice || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* ---- Form ---- */}
      <form onSubmit={generate} className="card">
        <h3 className="text-lg font-bold text-slate-900">Tell us about the prospect</h3>
        <p className="mt-1 text-sm text-slate-500">
          Pre-filled with an example — just hit Generate, or edit any field.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">Prospect name</label>
            <input className="field-input" value={form.prospectName} onChange={(e) => update("prospectName", e.target.value)} placeholder="Sarah Chen" />
          </div>
          <div>
            <label className="field-label">Their company *</label>
            <input className="field-input" value={form.prospectCompany} onChange={(e) => update("prospectCompany", e.target.value)} placeholder="Acme Analytics" />
          </div>
          <div>
            <label className="field-label">Their role</label>
            <input className="field-input" value={form.prospectRole} onChange={(e) => update("prospectRole", e.target.value)} placeholder="VP of Sales" />
          </div>
          <div>
            <label className="field-label">Your name</label>
            <input className="field-input" value={form.yourName} onChange={(e) => update("yourName", e.target.value)} placeholder="Alex" />
          </div>
        </div>

        <div className="mt-4">
          <label className="field-label">Research / trigger (what makes this personal)</label>
          <input className="field-input" value={form.context} onChange={(e) => update("context", e.target.value)} placeholder="just raised a Series B and is hiring AEs" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">Your company</label>
            <input className="field-input" value={form.yourCompany} onChange={(e) => update("yourCompany", e.target.value)} placeholder="ReplyForge" />
          </div>
          <div>
            <label className="field-label">Desired call to action</label>
            <input className="field-input" value={form.cta} onChange={(e) => update("cta", e.target.value)} placeholder="a 15-minute call this week" />
          </div>
        </div>

        <div className="mt-4">
          <label className="field-label">What you offer (your value prop) *</label>
          <textarea className="field-input min-h-[72px] resize-y" value={form.offer} onChange={(e) => update("offer", e.target.value)} placeholder="an AI tool that writes cold emails that get 3x more replies" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">Tone</label>
            <select className="field-input" value={form.tone} onChange={(e) => update("tone", e.target.value)}>
              {TONES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label">Language</label>
            <select className="field-input" value={form.language} onChange={(e) => update("language", e.target.value)}>
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn-primary mt-5 w-full" disabled={loading}>
          {loading ? "Writing your email…" : "✨ Generate email + follow-ups"}
        </button>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </form>

      {/* ---- Results ---- */}
      <div className="card flex flex-col">
        <h3 className="text-lg font-bold text-slate-900">Your outreach sequence</h3>
        <p className="mt-1 text-sm text-slate-500">A first touch plus two follow-ups, ready to send.</p>

        {!result && !loading && (
          <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-14 text-center">
            <div className="text-3xl">✉️</div>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              Your personalized cold email and follow-up sequence will appear here.
            </p>
          </div>
        )}

        {loading && (
          <div className="mt-6 flex flex-1 flex-col items-center justify-center py-14 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-brand-600" />
            <p className="mt-3 text-sm text-slate-500">Crafting a reply-worthy sequence…</p>
          </div>
        )}

        {result && !loading && (
          <div className="mt-5 space-y-3">
            {notice && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">{notice}</p>
            )}
            <EmailCard label="First email" subject={result.email.subject} body={result.email.body} />
            {result.followUps.map((f, i) => (
              <EmailCard key={i} label={`Follow-up · day ${f.day}`} subject={f.subject} body={f.body} />
            ))}
            {result.tips.length > 0 && (
              <div className="rounded-xl bg-brand-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  Tips to boost replies
                </p>
                <ul className="mt-2 space-y-1.5">
                  {result.tips.map((tip, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-700">
                      <span className="text-brand-500">→</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
