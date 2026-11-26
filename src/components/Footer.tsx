"use client";

import { ArrowRight } from "lucide-react";
import { PulseLogo } from "./Navbar";
import { Reveal } from "./Reveal";

interface FooterProps {
  onStartTrial: (plan?: string) => void;
}

export function Footer({ onStartTrial }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.07]">
      {/* Minimal Pre-Footer CTA */}
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 rounded-2xl border border-white/[0.08] bg-[#101522] p-8 sm:p-10">
            <div className="max-w-lg">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white">
                Turn every meeting into clear next steps.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-400">
                Try PulseNote free for 14 days. No credit card required.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onStartTrial("Pro Plan")}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-[#0B0F19] hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-lg border border-white/12 px-5 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                View Pricing
              </a>
            </div>
          </div>
        </Reveal>

        {/* Footer Links Grid */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/[0.07] pt-12 md:grid-cols-5">
          <div className="col-span-2">
            <PulseLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Quiet, accurate meeting notes and follow-ups for product and
              engineering teams.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How it Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Integrations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Zoom &amp; Google Meet
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Slack Sync
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Linear &amp; Notion
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Microsoft Teams
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Security &amp; SOC 2
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onStartTrial("Team Plan")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Sales
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-slate-500">
          <p>&copy; 2026 PulseNote Labs, Inc.</p>
          <div className="flex items-center gap-6">
            <span>SOC 2 Type II</span>
            <span>GDPR Ready</span>
            <span>AES-256</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
