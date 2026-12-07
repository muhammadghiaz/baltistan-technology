import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CardBackdrop } from "@/components/CardBackdrop";
import { getService, services } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.tagline} ${service.intro}`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader title={service.title} subtitle={service.tagline} />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 sm:px-6 lg:grid-cols-5 lg:gap-12 lg:px-8">
        <div className="relative isolate aspect-[16/10] overflow-hidden rounded-2xl bg-navy shadow-lg shadow-navy/15 lg:col-span-2 lg:aspect-auto lg:min-h-[320px]">
          <CardBackdrop slug={service.slug} />
          <div className="absolute inset-0 bg-navy-deep/30" />
          <div className="relative flex h-full items-center justify-center text-white">
            <ServiceIcon slug={service.slug} className="h-20 w-20 drop-shadow" />
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="text-lg leading-relaxed text-ink/90">{service.intro}</p>
          <h2 className="mt-8 text-xl font-bold text-navy">What we offer</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.offerings.map((o) => (
              <li key={o} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/contact?service=${service.slug}`}
            className="mt-8 inline-flex items-center rounded-full bg-brand px-7 py-3 font-semibold text-white shadow-md transition hover:bg-brand-dark"
          >
            Enquire about this service
          </Link>
        </div>
      </div>

      <section className="border-t border-slate-100 bg-sky/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy/70">Other services</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-navy shadow-sm ring-1 ring-slate-200 transition hover:bg-brand hover:text-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
