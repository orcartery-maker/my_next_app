import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-4">Project not found</h2>
      <p className="mb-4">That isn&apos;t one of my projects.</p>
      <Link href="/" className="underline">
        Back home
      </Link>
    </main>
  );
}