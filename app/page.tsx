import type { Metadata } from "next";
import { Hero, Wave } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ${site.tagline}` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <section aria-label="Our services" className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-2 sm:gap-4 sm:px-6 lg:grid-cols-3 lg:gap-4 lg:px-8">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} compact />
          ))}
        </div>
      </section>
      <Wave />
    </>
  );
}
