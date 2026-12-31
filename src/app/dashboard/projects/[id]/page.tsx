import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProjectById } from "@/data/projects";
import { ProjectDetailView } from "@/components/dashboard/projects/ProjectDetailView";

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-8 max-w-360 mx-auto">
          <div className="h-64 border border-site-rule bg-site-white animate-pulse" />
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
