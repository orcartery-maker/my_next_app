export default function ProjectsLayout({
  children,
}: LayoutProps<"/projects">) {
  return (
    <section>
      <h2 className="px-6 pt-6 text-sm font-semibold">Gerald&apos;s Projects</h2>
      {children}
    </section>
  );
}