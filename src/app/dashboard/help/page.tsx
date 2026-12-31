import type { Metadata } from "next";
import { HelpCenter } from "@/components/dashboard/help/HelpCenter";

export const metadata: Metadata = {
  title: "Help & Support — SiteOps",
  description: "Documentation, FAQs, keyboard shortcuts and troubleshooting for SiteOps.",
};

export default function HelpPage() {
  return <HelpCenter />;
}
