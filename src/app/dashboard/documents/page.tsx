import type { Metadata } from "next";
import { DocumentsWorkspace } from "@/components/dashboard/documents/DocumentsWorkspace";

export const metadata: Metadata = {
  title: "Documents — SiteOps",
  description: "Centralized document management, previews and verification.",
};

export default function DocumentsPage() {
  return <DocumentsWorkspace />;
}
