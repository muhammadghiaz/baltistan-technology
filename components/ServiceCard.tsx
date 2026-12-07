import Link from "next/link";
import type { Service } from "@/lib/services";
import { CardBackdrop } from "./CardBackdrop";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      aria-label={`${service.title} – view service`}
      className="group relative isolate block aspect-[16/9] overflow-hidden rounded-2xl bg-navy shadow-lg shadow-navy/20 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/30 sm:aspect-[2/1] lg:aspect-[16/8]"
    >
      <div className="absolute inset-0 transition duration-700 ease-out group-hover:scale-110">
        <CardBackdrop slug={service.slug} />
      </div>
      {/* depth: dark base, brand tint, top sheen */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/30 to-transparent" />
      <div className="absolute inset-0 bg-brand/10 mix-blend-overlay" />
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/15 to-transparent" />
      <div className="relative flex h-full flex-col items-center justify-center gap-2.5 px-3 text-center text-white">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40 backdrop-blur-sm transition duration-300 group-hover:bg-brand/80 group-hover:ring-white/70 sm:h-[72px] sm:w-[72px]">
          <ServiceIcon slug={service.slug} className="h-9 w-9 drop-shadow sm:h-10 sm:w-10" />
        </span>
        <span className="text-[17px] font-bold tracking-wide drop-shadow-md sm:text-lg">{service.title}</span>
        <span className="h-0.5 w-8 rounded-full bg-white/70 transition-all duration-300 group-hover:w-16 group-hover:bg-white" />
      </div>
    </Link>
  );
}
