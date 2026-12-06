import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-0 bg-navy-deep text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-semibold tracking-wide">{site.name}</p>
          <p className="text-white/70">{site.tagline}</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-white/80">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-white">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-white/60">© {new Date().getFullYear()} {site.name}. Skardu, Gilgit-Baltistan.</p>
      </div>
    </footer>
  );
}
