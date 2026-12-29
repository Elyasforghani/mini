import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return {
    title: project ? `${project.title} — Elyas` : "Project — Elyas",
  };
}

async function ProjectDetailLoader({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="h-[540px] w-full bg-white" />}>
      <ProjectDetailLoader params={params} />
    </Suspense>
  );
}
