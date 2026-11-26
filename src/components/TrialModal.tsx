"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

interface TrialModalProps {
  open: boolean;
  selectedPlan: string;
  onClose: () => void;
}

export function TrialModal({ open, selectedPlan, onClose }: TrialModalProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const handleClose = () => {
    setSubmitted(false);
    setEmail("");
    onClose();
  };

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#101522] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
              14-day free trial &middot; {selectedPlan}
            </p>
            <h3
              id="trial-modal-title"
              className="mt-2.5 text-2xl font-semibold tracking-tight text-white"
            >
              Create your workspace
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Connect Google Calendar or Outlook in under a minute. No credit
              card required.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="trial-work-email"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="trial-work-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/30 focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#0B0F19] hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Continue with Email
              </button>
            </form>
            <p className="mt-4 text-center text-xs text-slate-500">
              SOC 2 Type II &middot; GDPR compliant &middot; Cancel anytime
            </p>
          </>
        ) : (
          <div className="py-3 text-center">
            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05]">
              <Check className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Check your inbox
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              We sent a sign-in link for{" "}
              <span className="text-slate-200">{selectedPlan}</span> to{" "}
              <span className="text-white">{email}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
