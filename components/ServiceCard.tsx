import Link from "next/link";
import type { Service } from "@/lib/services";
import { Scene } from "./Scenes";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      aria-label={`${service.title} – view service`}
      className="group relative isolate block aspect-[16/9] overflow-hidden rounded-2xl bg-navy shadow-lg shadow-navy/15 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/25 sm:aspect-[2/1] lg:aspect-[16/8]"
    >
      <div className="absolute inset-0 transition duration-500 group-hover:scale-105">
        <Scene slug={service.slug} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-navy-deep/25 to-navy-deep/10" />
      <div className="relative flex h-full flex-col items-center justify-center gap-2 px-3 text-center text-white">
        <ServiceIcon slug={service.slug} className="h-12 w-12 drop-shadow sm:h-14 sm:w-14" />
        <span className="text-[17px] font-bold drop-shadow sm:text-lg">{service.title}</span>
      </div>
    </Link>
  );
}
