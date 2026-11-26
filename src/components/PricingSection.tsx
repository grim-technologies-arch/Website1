"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

interface PricingSectionProps {
  onSelectPlan: (plan: string) => void;
}

interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

const TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    description: "For individuals automating personal calls and notes.",
    monthlyPrice: 0,
    ctaLabel: "Get Started Free",
    features: [
      "5 AI-transcribed meetings / month",
      "Up to 30 minutes per meeting",
      "Instant executive summaries",
      "5 supported languages",
      "Export to Markdown & PDF",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description:
      "For power users and product teams shipping decisions every day.",
    monthlyPrice: 20,
    highlighted: true,
    ctaLabel: "Start 14-Day Free Trial",
    features: [
      "Unlimited meetings & recording length",
      "Auto-assigned AI Action Items",
      "Instant Slack, Notion & Linear sync",
      "38+ languages with live translation",
      "Custom vocabulary & speaker profiles",
      "Priority sub-250ms transcription",
    ],
  },
  {
    id: "team",
    name: "Team",
    description:
      "For growing organizations needing shared search and admin controls.",
    monthlyPrice: 45,
    ctaLabel: "Start Team Trial",
    features: [
      "Everything in Pro, plus shared library",
      "Cross-meeting semantic search",
      "CRM auto-sync (HubSpot & Salesforce)",
      "SSO / SAML & granular permissions",
      "Zero-retention data encryption",
      "Dedicated onboarding & SLA",
    ],
  },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const isYearly = billing === "yearly";

  const getDisplayPrice = (monthlyPrice: number) => {
    if (monthlyPrice === 0) return 0;
    return isYearly ? Math.round(monthlyPrice * 0.8) : monthlyPrice;
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Simple, transparent plans.
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Start free in seconds. Upgrade only when your team is ready.
            </p>
          </div>

          {/* Interactive Monthly / Yearly Toggle */}
          <div className="inline-flex self-start md:self-auto items-center gap-2.5 rounded-xl border border-white/[0.09] bg-[#0F1422] p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={!isYearly}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                !isYearly
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={isYearly}
              aria-label="Toggle yearly billing with 20% discount"
              onClick={() =>
                setBilling((prev) => (prev === "yearly" ? "monthly" : "yearly"))
              }
              className="relative inline-flex h-5 w-10 shrink-0 items-center rounded-full border border-white/15 bg-[#0B0F19] p-0.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform duration-200 ${
                  isYearly ? "translate-x-4.5" : "translate-x-0.5"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-pressed={isYearly}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                isYearly
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>Yearly</span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-slate-200">
                -20%
              </span>
            </button>
          </div>
        </Reveal>

        {/* 3-Tier Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          {TIERS.map((tier, idx) => {
            const price = getDisplayPrice(tier.monthlyPrice);
            const annualSavings =
              tier.monthlyPrice > 0
                ? Math.round(tier.monthlyPrice * 12 * 0.2)
                : 0;

            return (
              <Reveal key={tier.id} delayMs={idx * 70} className="flex">
                <div
                  className={`relative flex w-full flex-col justify-between rounded-2xl p-7 transition-colors ${
                    tier.highlighted
                      ? "bg-[#121827] border border-white/25 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)]"
                      : "glass-card hover:border-white/15"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {tier.name}
                      </h3>
                      {tier.highlighted ? (
                        <span className="rounded-md border border-white/15 bg-white/[0.08] px-2 py-0.5 font-mono text-[11px] text-white">
                          Popular
                        </span>
                      ) : isYearly && tier.monthlyPrice > 0 ? (
                        <span className="font-mono text-[11px] text-slate-400">
                          Save ${annualSavings}/yr
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-slate-400 min-h-[40px]">
                      {tier.description}
                    </p>

                    {/* Price */}
                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span
                        data-testid={`price-${tier.id}`}
                        className="text-4xl font-semibold tracking-tight text-white font-mono"
                      >
                        ${price}
                      </span>
                      <span className="text-sm text-slate-500">
                        {tier.monthlyPrice === 0
                          ? "/ forever"
                          : "/ user / mo"}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-500 min-h-[18px]">
                      {tier.monthlyPrice === 0
                        ? "No credit card required"
                        : isYearly
                        ? `Billed $${price * 12} yearly (20% off $${tier.monthlyPrice}/mo)`
                        : "Billed monthly · Save 20% with yearly"}
                    </p>

                    <div className="my-6 h-px bg-white/[0.07]" />

                    <ul className="space-y-3 text-sm text-slate-300">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan(
                        `${tier.name} (${isYearly ? "Yearly" : "Monthly"})`
                      )
                    }
                    className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      tier.highlighted
                        ? "bg-white text-[#0B0F19] hover:bg-slate-200"
                        : "border border-white/12 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
