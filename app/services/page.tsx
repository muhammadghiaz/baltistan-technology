import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business solutions, IT & software, AI & automation, data & analytics, engineering & energy and professional services in Skardu and Gilgit-Baltistan.",
  alternates: { canonical: "/services" },
};

// One accent colour per service so the list is easy to scan.
const accents = [
  "from-teal-500 to-blue-700",
  "from-indigo-500 to-navy",
  "from-fuchsia-500 to-violet-700",
  "from-cyan-500 to-blue-800",
  "from-amber-400 to-orange-600",
  "from-navy to-brand",
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" subtitle="What we do for businesses, institutions and communities in Baltistan." />
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <ul className="grid gap-5 lg:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
              <div className={`flex items-center gap-4 bg-gradient-to-r ${accents[i % accents.length]} px-5 py-4 text-white`}>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow">
                  <ServiceIcon slug={s.slug} className="h-8 w-8 text-navy" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold">{s.title}</h2>
                  <p className="text-sm text-white/90">{s.tagline}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-ink/85">{s.intro}</p>
                <ul className="mt-4 space-y-2">
                  {s.offerings.map((o) => (
                    <li key={o} className="flex gap-2.5 text-[15px]">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3 pt-1">
                  <Link href={`/services/${s.slug}`} className="inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark">
                    View details
                  </Link>
                  <Link href={`/contact?service=${s.slug}`} className="inline-flex rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-sky">
                    Enquire
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
