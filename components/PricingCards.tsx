import LeadCapture from "./LeadCapture";

type Plan = {
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  features: string[];
  popular?: boolean;
  checkoutUrl?: string;
};

function Check() {
  return (
    <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PricingCards() {
  const plans: Plan[] = [
    {
      name: "Starter",
      price: "$49",
      cadence: "/mo",
      tagline: "For solo founders and individual reps.",
      features: [
        "1 seat",
        "500 AI emails / month",
        "Personalized 3-touch sequences",
        "8 languages",
        "Copy-to-clipboard export",
      ],
      checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_STARTER_URL || undefined,
    },
    {
      name: "Growth",
      price: "$149",
      cadence: "/mo",
      tagline: "For growing sales teams.",
      popular: true,
      features: [
        "5 seats",
        "5,000 AI emails / month",
        "Everything in Starter",
        "Reply-boosting tips per prospect",
        "Tone & brand voice controls",
        "Priority email support",
      ],
      checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_GROWTH_URL || undefined,
    },
    {
      name: "Scale",
      price: "$399",
      cadence: "/mo",
      tagline: "For agencies and outbound teams at scale.",
      features: [
        "Unlimited seats",
        "25,000 AI emails / month",
        "Everything in Growth",
        "API access",
        "Dedicated onboarding",
        "SSO & priority support",
      ],
      checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_SCALE_URL || undefined,
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`relative flex flex-col rounded-2xl border bg-white p-7 shadow-sm ${
            plan.popular ? "border-brand-500 ring-2 ring-brand-500" : "border-slate-200"
          }`}
        >
          {plan.popular && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
              Most popular
            </span>
          )}
          <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{plan.tagline}</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">{plan.price}</span>
            <span className="text-sm font-medium text-slate-500">{plan.cadence}</span>
          </div>

          <ul className="mt-6 flex-1 space-y-3">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-slate-700">
                <Check />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <LeadCapture
              label={plan.checkoutUrl ? `Get ${plan.name}` : "Start free trial"}
              plan={plan.name}
              source={`pricing-${plan.name.toLowerCase()}`}
              checkoutUrl={plan.checkoutUrl}
              variant={plan.popular ? "primary" : "secondary"}
              className="w-full"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
