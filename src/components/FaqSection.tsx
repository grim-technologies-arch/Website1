"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "How does PulseNote join my meetings?",
    a: "Connect Google Calendar or Microsoft Outlook once, and PulseNote automatically joins your Zoom, Google Meet, and Teams calls. You can choose between our lightweight assistant or bot-free desktop audio capture on macOS and Windows.",
  },
  {
    q: "How accurate is Instant Transcription across accents and languages?",
    a: "PulseNote achieves 99.2% word accuracy across 38+ languages with automatic language detection and speaker diarization. On Pro and Team plans, you can also add custom jargon, product names, and acronyms to your workspace glossary.",
  },
  {
    q: "How does the Slack Sync integration work?",
    a: "Map recurring meetings or keywords directly to Slack channels like #product-sync or #eng-standup. Within 10 seconds of a meeting wrapping, PulseNote posts a concise summary, key decisions, and tagged @owner action items.",
  },
  {
    q: "Is our meeting data encrypted and private?",
    a: "Yes. All recordings and transcripts are encrypted in transit (TLS 1.3) and at rest (AES-256). PulseNote is SOC 2 Type II certified, GDPR compliant, and never trains foundation models on your workspace data.",
  },
  {
    q: "How does the 20% yearly billing discount work?",
    a: "Choosing Yearly billing lowers Pro from $20 to $16/user/month and Team from $45 to $36/user/month. Every paid tier also starts with a full 14-day free trial with no credit card required upfront.",
  },
  {
    q: "Can we switch tiers or cancel anytime?",
    a: "Yes. You can upgrade, downgrade, or cancel directly from your workspace billing settings in two clicks, and export all your transcripts and summaries in Markdown or PDF anytime.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Clear answers on setup, privacy, integrations, and billing.
          </p>
        </Reveal>

        <Reveal delayMs={60} className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  id={`faq-trigger-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-medium text-slate-200 group-hover:text-white transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-white" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${idx}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-400">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
