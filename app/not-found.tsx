import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-navy">Page not found</h1>
      <p className="mt-3 text-ink/80">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark">
        Back to home
      </Link>
    </div>
  );
}
