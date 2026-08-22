import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/kontakt/ContactForm";
import ContactInfo from "@/components/kontakt/ContactInfo";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktirajte Mihajla Stamenkovića, junior full-stack developera iz Beograda — email, GitHub, LinkedIn ili kontakt forma. Odgovor u roku od 1–2 radna dana.",
  alternates: {
    canonical: "/kontakt",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Početna",
      item: "https://stamenkovicc.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Kontakt",
      item: "https://stamenkovicc.com/kontakt",
    },
  ],
};

export default function KontaktPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SectionHeading
        as="h1"
        title="Kontaktirajte me"
        description="Popunite formu ili mi pišite direktno na email — javljam se u roku od 1–2 radna dana."
      />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
        <ContactForm />
        <ContactInfo />
      </div>
    </div>
  );
}
