import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "Projects | Gerald" };

export default function ProjectsPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Projects</h1>
      <ul className="space-y-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="underline">
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}