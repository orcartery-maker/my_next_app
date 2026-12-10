import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = { title: "Projects | Gerald" };

export default function ProjectsPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}