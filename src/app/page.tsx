"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { GlobalGrowthAndStats } from "@/components/GlobalGrowthAndStats";
import { ServicesSection } from "@/components/ServicesSection";
import { HowToUseAndPayments } from "@/components/HowToUseAndPayments";
import { KeyFeaturesAndStory } from "@/components/KeyFeaturesAndStory";
import { KeyPowerGrid } from "@/components/KeyPowerGrid";
import { BenefitAndAffiliate } from "@/components/BenefitAndAffiliate";
import { TrustAndTestimonials } from "@/components/TrustAndTestimonials";
import { CountriesAndFaq } from "@/components/CountriesAndFaq";
import { BlogsPaymentsFooter } from "@/components/BlogsPaymentsFooter";
import { AuthModal } from "@/components/AuthModal";

export default function HomePage() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

  const handleOpenAuth = (mode: "signin" | "signup") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar onOpenAuth={handleOpenAuth} />
      <HeroSection onOpenAuth={handleOpenAuth} />
      <GlobalGrowthAndStats />
      <ServicesSection onOpenAuth={handleOpenAuth} />
      <HowToUseAndPayments onOpenAuth={handleOpenAuth} />
      <KeyFeaturesAndStory onOpenAuth={handleOpenAuth} />
      <KeyPowerGrid onOpenAuth={handleOpenAuth} />
      <BenefitAndAffiliate onOpenAuth={handleOpenAuth} />
      <TrustAndTestimonials />
      <CountriesAndFaq onOpenAuth={handleOpenAuth} />
      <BlogsPaymentsFooter onOpenAuth={handleOpenAuth} />

      <AuthModal
        isOpen={authOpen}
        mode={authMode}
        onClose={() => setAuthOpen(false)}
        onSwitchMode={setAuthMode}
      />
    </main>
  );
}
