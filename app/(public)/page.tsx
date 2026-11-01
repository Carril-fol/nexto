"use client";

import NavbarUnlogged from "@/app/components/NavbarUnlogged";
import HeroSection from "@/app/features/landing/components/HeroSection";
import FunctionsSection from "@/app/features/landing/components/FunctionsSection";
import QuestionsSection from "@/app/features/landing/components/QuestionsSection";
import CTASection from "@/app/features/landing/components/CTASection";

export default function Landing() {
  return (
    <div>
      <NavbarUnlogged />
      <main>
        <HeroSection />
        <FunctionsSection />
        <QuestionsSection />
        <CTASection />
      </main>
    </div>
  );
}