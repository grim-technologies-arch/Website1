"use client";

import { ArrowRight } from "lucide-react";
import { HeroMockup } from "./HeroMockup";
import { Reveal } from "./Reveal";

interface HeroSectionProps {
  onStartTrial: (plan?: string) => void;
}

export function HeroSection({ onStartTrial }: HeroSectionProps) {
  return (
    <section className="relative pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 text-center">
        <Reveal>
          {/* Quiet Editorial Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1 text-xs text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span>PulseNote 2.4 &mdash; Live transcription in 38 languages</span>
          </div>

          {/* High-Contrast Human Typography (Zero Gradient Text) */}
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
            Never take meeting notes again.{" "}
            <span className="text-slate-400">Ship decisions faster.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-8">
            PulseNote joins Zoom, Google Meet, and Teams to capture accurate
            transcripts, concise summaries, and owner-assigned action items
            synced directly to Slack.
          </p>

          {/* Two Clean CTA Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onStartTrial("Pro Plan")}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#0B0F19] hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.07] transition-colors"
            >
              See How It Works
            </a>
          </div>

          {/* Micro Trust Copy */}
          <p className="mt-5 text-xs text-slate-500">
            No credit card required &middot; 14-day Pro trial &middot; SOC 2 Type
            II
          </p>
        </Reveal>

        {/* Interactive Meeting Summary Mockup */}
        <Reveal delayMs={100}>
          <HeroMockup />
        </Reveal>
      </div>
    </section>
  );
}
