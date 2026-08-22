import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Junior Full-Stack Developer u Beogradu",
  description:
    "Junior full-stack developer iz Beograda. Izrada sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa. Otvoren za posao i freelance.",
  alternates: {
    canonical: "/",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Mihajlo Stamenković",
  url: "https://stamenkovicc.com",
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
      <ServicesOverview />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
