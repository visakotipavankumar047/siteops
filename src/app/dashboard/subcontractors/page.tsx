import type { Metadata } from "next";
import { SubcontractorDirectory } from "@/components/dashboard/subcontractors/SubcontractorDirectory";

export const metadata: Metadata = {
  title: "Subcontractors — SiteOps",
  description:
    "Discover, filter, verify and coordinate specialist construction subcontractors across Germany.",
};

export default function SubcontractorsPage() {
  return <SubcontractorDirectory />;
}
