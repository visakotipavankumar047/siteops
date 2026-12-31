import { Suspense } from "react";
import type { Metadata } from "next";
import { MatchingWorkspace } from "@/components/dashboard/matching/MatchingWorkspace";

export const metadata: Metadata = {
  title: "Marketplace Matching — SiteOps",
  description:
    "Match qualified, available and compliant subcontractors to construction project requirements.",
};

export default function MatchingPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 max-w-360 mx-auto">
          <div className="h-96 border border-site-rule bg-site-white animate-pulse" />
        </div>
      }
    >
      <MatchingWorkspace />
    </Suspense>
  );
}
