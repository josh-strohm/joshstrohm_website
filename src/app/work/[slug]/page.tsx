import { notFound } from "next/navigation";
import { projects, getProjectBySlug, getRelatedProjects } from "../../../data/projects";
import ProjectClient from "./ProjectClient";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(resolvedParams.slug, 3);

  return <ProjectClient project={project} relatedProjects={relatedProjects} />;
}
