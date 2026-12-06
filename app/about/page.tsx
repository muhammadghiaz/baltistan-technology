import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: practical technology and engineering services for Skardu and Gilgit-Baltistan.`,
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Local", text: "Built in Baltistan, for the needs of Skardu and adjoining areas." },
  { title: "Practical", text: "Simple, reliable solutions that are easy to use and maintain." },
  { title: "Dependable", text: "Clear communication, honest advice and work delivered on time." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" subtitle={site.tagline} />
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-lg leading-relaxed text-ink/90">
          {site.name} brings modern technology and engineering expertise to businesses, institutions and communities in
          Skardu and across Gilgit-Baltistan, from software and automation to data, energy and professional consulting.
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-navy">{v.title}</h2>
              <p className="mt-2 text-ink/80">{v.text}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="mt-10 inline-flex rounded-full bg-brand px-7 py-3 font-semibold text-white shadow-md transition hover:bg-brand-dark"
        >
          Contact us
        </Link>
      </div>
    </>
  );
}
