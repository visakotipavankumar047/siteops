import { SmoothScroll } from "@/components/marketing/SmoothScroll";
import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { IndustryProblem } from "@/components/marketing/IndustryProblem";
import { ProductShowcase } from "@/components/marketing/ProductShowcase";
import { ProductCapabilities } from "@/components/marketing/ProductCapabilities";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { BuiltForTeams } from "@/components/marketing/BuiltForTeams";
import { PerformancePreview } from "@/components/marketing/PerformancePreview";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Footer } from "@/components/marketing/Footer";

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <IndustryProblem />
        <ProductShowcase />
        <ProductCapabilities />
        <HowItWorks />
        <BuiltForTeams />
        <PerformancePreview />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
