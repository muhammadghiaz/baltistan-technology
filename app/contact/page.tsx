import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { LinkedInLink, WhatsAppLink } from "@/components/Social";
import { serviceSlugs } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send an inquiry to Baltistan Technology or message us on WhatsApp.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ service?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const defaultService = service && serviceSlugs.includes(service) ? service : "";

  return (
    <>
      <PageHeader title="Contact Us" subtitle="Send us an inquiry and we will get back to you." />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-3">
          <ContactForm defaultService={defaultService} />
        </div>
        <aside className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-sky/50 p-6">
            <h2 className="text-lg font-bold text-navy">Prefer to chat?</h2>
            <p className="mt-2 text-ink/80">Message us directly on WhatsApp or connect on LinkedIn.</p>
            <div className="mt-4 flex gap-3">
              <WhatsAppLink className="h-12 w-12" />
              <LinkedInLink className="h-12 w-12" />
            </div>
            <p className="mt-6 text-sm text-ink/70">Skardu, Gilgit-Baltistan, Pakistan</p>
          </div>
        </aside>
      </div>
    </>
  );
}
