import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;

  // DEMO ONLY: 2-second delay so the loading screen can be seen
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // DEMO ONLY: /projects/broken triggers error.tsx
  if (slug === "broken") {
    throw new Error("This project is broken.");
  }

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">{project.name}</h1>
      <p className="mb-4">{project.description}</p>
      <FavoriteButton />
      <div>
        <Link href="/projects" className="underline">
          Back to projects
        </Link>
      </div>
    </main>
  );
}