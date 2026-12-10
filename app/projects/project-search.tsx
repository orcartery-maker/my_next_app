"use client";

import { useState } from "react";
import Link from "next/link";

type Project = {
  slug: string;
  name: string;
  description: string;
};

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const results = projects.filter((project) =>
    project.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        className="border rounded px-3 py-1 mb-4"
      />

      {results.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <ul className="space-y-2">
          {results.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="underline">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}