/*
 * Home — PGIS Website
 * Design: Clinical Brutalism / Biomedical Data Visualization
 * Assembles all section components in order
 */

import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import WhatIsPGIS from "@/components/WhatIsPGIS";
import StorySection from "@/components/StorySection";
import HowItWorks from "@/components/HowItWorks";
import OpenSourceSection from "@/components/OpenSourceSection";
import ForPatients from "@/components/ForPatients";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[oklch(0.09_0.01_286)]">
      <NavBar />
      <HeroSection />
      <WhatIsPGIS />
      <StorySection />
      <HowItWorks />
      <OpenSourceSection />
      <ForPatients />
      <CTASection />
      <Footer />
    </div>
  );
}
