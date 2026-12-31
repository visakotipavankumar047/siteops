import type { Metadata } from "next";
import { ComplianceWorkspace } from "@/components/dashboard/compliance/ComplianceWorkspace";

export const metadata: Metadata = {
  title: "Compliance — SiteOps",
  description: "Monitor subcontractor certifications, expirations and verification rules.",
};

export default function CompliancePage() {
  return <ComplianceWorkspace />;
}
