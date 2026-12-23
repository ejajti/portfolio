import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import KnowledgeOverview from "@/components/home/KnowledgeOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CtaSection from "@/components/home/CtaSection";
import { BASE_URL, KRATAK_OPIS } from "@/lib/profil";

export const metadata: Metadata = {
  description: KRATAK_OPIS,
  alternates: {
    canonical: "/",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Mihajlo Stamenković",
  url: BASE_URL,
  inLanguage: "sr-RS",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Hero />
      <KnowledgeOverview />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
