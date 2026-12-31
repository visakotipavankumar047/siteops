import type { Metadata } from "next";
import { OnboardingWorkspace } from "@/components/dashboard/onboarding/OnboardingWorkspace";

export const metadata: Metadata = {
  title: "Onboarding — SiteOps",
  description: "Subcontractor onboarding pipeline, document review and verification.",
};

export default function OnboardingPage() {
  return <OnboardingWorkspace />;
}
