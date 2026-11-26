"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TrustedBy } from "./TrustedBy";
import { FeaturesBento } from "./FeaturesBento";
import { HowItWorks } from "./HowItWorks";
import { PricingSection } from "./PricingSection";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { TrialModal } from "./TrialModal";

export function LandingPage() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Pro Plan");

  const openTrialModal = (plan = "Pro Plan") => {
    setSelectedPlan(plan);
    setTrialOpen(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0B0F19]">
      <Navbar onStartTrial={openTrialModal} />
      <main className="flex-1">
        <HeroSection onStartTrial={openTrialModal} />
        <TrustedBy />
        <FeaturesBento />
        <HowItWorks />
        <PricingSection onSelectPlan={openTrialModal} />
        <FaqSection />
      </main>
      <Footer onStartTrial={openTrialModal} />
      <TrialModal
        open={trialOpen}
        selectedPlan={selectedPlan}
        onClose={() => setTrialOpen(false)}
      />
    </div>
  );
}
