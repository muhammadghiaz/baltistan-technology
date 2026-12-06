import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business solutions, IT & software, AI & automation, data & analytics, engineering & energy and professional services in Skardu and Gilgit-Baltistan.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" subtitle="Six focus areas, one local team." />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 pb-14 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:grid-cols-3 lg:gap-6 lg:px-8">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </>
  );
}
