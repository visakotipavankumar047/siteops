import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/dashboard/projects/ProjectsDirectory";

export const metadata: Metadata = {
  title: "Projects — SiteOps",
  description: "Manage construction projects, schedules and workforce requirements.",
};

export default function ProjectsPage() {
  return <ProjectsDirectory />;
}
