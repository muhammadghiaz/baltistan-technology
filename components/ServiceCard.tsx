import Link from "next/link";
import type { Service } from "@/lib/services";
import { CardBackdrop } from "./CardBackdrop";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  // compact: on large screens the height follows the window so both rows fit on the first screen
  const size = compact
    ? "aspect-[16/8] sm:aspect-[2/1] lg:aspect-auto lg:h-[clamp(120px,21vh,200px)]"
    : "aspect-[16/8] sm:aspect-[2/1] lg:aspect-[16/8]";
  return (
    <Link
      href={`/services/${service.slug}`}
      aria-label={`${service.title} – view service`}
      className={`group relative isolate block overflow-hidden rounded-2xl bg-navy shadow-lg shadow-navy/25 ring-1 ring-white/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/40 ${size}`}
    >
      <div className="absolute inset-0 transition duration-700 ease-out group-hover:scale-110">
        <CardBackdrop slug={service.slug} />
      </div>
      {/* light touch: keeps colours bright, only a soft darkening behind the text */}
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/45 to-transparent" />
      <div className="relative flex h-full flex-col items-center justify-center gap-2 px-3 text-center text-white">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg shadow-black/25 transition duration-300 group-hover:scale-110 group-hover:bg-yellow-300 lg:h-[clamp(52px,8vh,72px)] lg:w-[clamp(52px,8vh,72px)]">
          <ServiceIcon slug={service.slug} className="h-8 w-8 text-navy lg:h-[60%] lg:w-[60%]" />
        </span>
        <span className="text-xl font-extrabold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,.6)] sm:text-2xl lg:text-[clamp(18px,3vh,26px)]">
          {service.title}
        </span>
      </div>
    </Link>
  );
}
