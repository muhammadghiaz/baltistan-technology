import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Homepage banner: /public/images/banner-baltistan.webp (replace the file to change it).
 * The image always covers the whole banner area edge to edge. The picture already contains
 * the brand name, so the heading stays in the page as hidden text for search engines.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-sky" aria-label="Baltistan Technology">
      <div className="home-banner relative w-full" style={{ aspectRatio: "1144 / 324" }}>
        <Image
          src="/images/banner-baltistan.webp"
          alt="Baltistan Technology – hydropower, renewable energy and smart technologies for a sustainable Baltistan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_8%]"
        />
      </div>
      <h1 className="sr-only">{site.name}</h1>
      <p className="sr-only">{site.tagline}</p>
    </section>
  );
}

export function Wave() {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-14 w-full sm:h-20" aria-hidden="true">
      <path d="M0 50C200 10 400 90 700 55S1200 5 1440 45V90H0Z" fill="#cfe4fb" />
      <path d="M0 62C240 30 460 95 760 66S1230 28 1440 60V90H0Z" fill="#1677e8" />
      <path d="M0 76C260 54 520 98 820 78S1270 58 1440 76V90H0Z" fill="#0b2a6b" />
    </svg>
  );
}
