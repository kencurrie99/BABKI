# ReplyForge — AI cold emails that get replies 💸

A complete, sellable **B2B AI SaaS** starter. Prospect details go in → a personalized
cold email + a 2-step follow-up sequence comes out, powered by Claude. Ships with a
conversion-focused landing page, a free live demo, pricing, lead capture, and a
payments-ready checkout path.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS + the Anthropic SDK**.

> Repo codename: **BABKI** (Russian slang for *cash*). This is the thing you sell.

---

## What's inside

| Page / Route | What it does |
|---|---|
| `/` | Landing page: hero, **live AI demo**, how-it-works, features, pricing, FAQ |
| `/pricing` | 3-tier pricing with checkout / lead-capture buttons |
| `/app` | The full email generator (your product UI) |
| `/privacy`, `/terms` | Legal templates |
| `POST /api/generate` | Generates the email sequence via Claude (with a no-key fallback) |
| `POST /api/leads` | Captures trial signups / leads |

The app **runs with zero configuration** — without an API key it shows realistic sample
output so you can demo the UX immediately. Add a key to generate real, personalized emails.

---

## 1. Run it locally (2 minutes)

```bash
npm install
cp .env.example .env.local   # then paste your ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000.

> No `ANTHROPIC_API_KEY` yet? It still runs — the demo returns a polished sample and tells
> you to add a key for real AI generation.

---

## 2. Environment variables

See [`.env.example`](./.env.example). The important ones:

| Variable | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | For real AI | Your key from [console.anthropic.com](https://console.anthropic.com) |
| `ANTHROPIC_MODEL` | No | Defaults to `claude-opus-4-8` (best quality). Use `claude-sonnet-4-6` or `claude-haiku-4-5` to cut cost on a public demo. |
| `NEXT_PUBLIC_STRIPE_*_URL` | No | Stripe Payment Link URLs — turns pricing buttons into real checkout |
| `LEADS_WEBHOOK_URL` | No | Forward every lead to Zapier / Make / Slack / your CRM |
| `DEMO_RATE_LIMIT` | No | Max demo generations per IP per 10 min (default 8) — protects your API spend |

---

## 3. Deploy (get a live URL today)

**Vercel (recommended):**

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add `ANTHROPIC_API_KEY` (and any optional vars) in **Project → Settings → Environment Variables**.
4. Deploy. You get a public `https://…vercel.app` URL in ~1 minute.

Works on any Node host (`npm run build && npm run start`). Note: on serverless hosts the
local `data/leads.json` file is ephemeral — set `LEADS_WEBHOOK_URL` so leads land somewhere durable.

---

## 4. Take payments today (no code)

You don't need to build billing to start charging:

1. Go to **Stripe → Payment Links**, create one link per plan (Starter / Growth / Scale).
2. Paste the URLs into `NEXT_PUBLIC_STRIPE_STARTER_URL`, `…_GROWTH_URL`, `…_SCALE_URL`.
3. Redeploy. The pricing buttons now send buyers straight to Stripe checkout.

If those env vars are empty, the buttons collect emails as leads instead — so the funnel
works either way.

---

## 5. How the AI works

- `lib/anthropic.ts` builds a tuned cold-email copywriter system prompt and calls the
  Claude Messages API via the official `@anthropic-ai/sdk`.
- It returns structured JSON: `{ email, followUps[], tips[] }`, parsed defensively.
- The default model is `claude-opus-4-8`. Switch via `ANTHROPIC_MODEL` to trade cost vs. quality.
- No key, or an API error? It falls back to a deterministic sample (English + Russian) so the
  product never shows a broken screen in front of a prospect.

---

## 6. The "first sales tomorrow" playbook 🚀

The product is the easy part — here's the honest path to revenue. *(Eat your own dog food: use
ReplyForge to sell ReplyForge.)*

**Tonight**
1. Deploy to Vercel, add your API key, create the 3 Stripe Payment Links.
2. Rename the brand if you want (see §7). Replace the placeholder testimonials with real ones
   as soon as you have them — keep the page honest.
3. Pick **one** narrow niche to sell to (e.g. "B2B SaaS founders doing outbound", "recruiting
   agencies", "real-estate teams"). Narrow converts.

**Tomorrow morning**
4. Build a list of 30–50 prospects in that niche (LinkedIn Sales Nav, Apollo, Clay, or hand-picked).
5. For each, open `/app`, paste their company + a real trigger (a raise, a hire, a launch), and
   generate a sequence. Send from your normal inbox.
6. Lead with the demo: *"I built a tool that wrote this email — want to try it on your prospects?"*
   The email itself is the demo.

**Tomorrow afternoon**
7. Offer a 7-day trial via the pricing page. For warm replies, drop the Stripe link directly.
8. Post the live demo link in 2–3 relevant communities (founder Slacks, r/sales, indie hacker
   groups, X). The free no-signup demo is your best top-of-funnel asset.

**Pricing math to repeat in every pitch:** one booked meeting is usually worth far more than
$49–$399/mo. That's the whole sale.

> ⚠️ Send responsibly: only email people you have a lawful basis to contact, honor opt-outs, and
> comply with CAN-SPAM / GDPR / CASL. Sustainable outbound is personalized and low-volume, not spray-and-pray.

---

## 7. Customizing

- **Rename the brand:** search-replace `ReplyForge` across `app/`, `components/`, and `layout.tsx`
  metadata. Swap the mark in `app/icon.svg`.
- **Colors:** the `brand` palette lives in `tailwind.config.ts`.
- **Copy & pricing:** edit `app/page.tsx`, `app/pricing/page.tsx`, and `components/PricingCards.tsx`.
- **The AI prompt / output:** all in `lib/anthropic.ts` — tighten the system prompt or change the
  output shape to fit your niche.

---

## 8. Project structure

```
app/
  layout.tsx            # root layout + SEO metadata
  page.tsx              # landing page (hero, demo, features, pricing, FAQ)
  pricing/page.tsx      # pricing page
  app/page.tsx          # the generator app/dashboard
  privacy, terms/       # legal templates
  api/generate/route.ts # Claude-powered generation endpoint
  api/leads/route.ts    # lead capture endpoint
components/
  Demo.tsx              # the interactive generator widget
  LeadCapture.tsx       # email-capture modal / Stripe button
  Nav, Footer, PricingCards
lib/
  anthropic.ts          # Claude call + prompt + no-key fallback
  rateLimit.ts          # in-memory demo rate limiting
  leads.ts              # lead persistence (file + webhook + logs)
```

---

## Notes & honesty

- The testimonials and headline stats on the landing page are **illustrative placeholders** — a
  starting point for a template. Replace them with your real numbers and customer quotes before
  you scale traffic. Don't ship fabricated social proof.
- The privacy/terms pages are templates, not legal advice.

Now go make some бабки. 💰
