import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and work by Baltistan Technology.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" subtitle="Selected work across our six service areas." />
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-brand/40 bg-sky/50 p-8 text-center sm:p-12">
            <p className="text-lg font-semibold text-navy">Our project showcase is being prepared.</p>
            <p className="mx-auto mt-2 max-w-lg text-ink/80">
              Have a project in mind? Tell us about it and we will get back to you.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-brand px-7 py-3 font-semibold text-white shadow-md transition hover:bg-brand-dark"
            >
              Start a conversation
            </Link>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {p.category}
                  {p.year ? ` · ${p.year}` : ""}
                </p>
                <h2 className="mt-2 text-lg font-bold text-navy">{p.title}</h2>
                <p className="mt-2 text-ink/80">{p.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
