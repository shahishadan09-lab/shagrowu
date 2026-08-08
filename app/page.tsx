import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <FeaturedWork />
      <ServicesOverview />
      <CTASection />
    </>
  );
}
