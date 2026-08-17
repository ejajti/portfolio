import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Junior Full-Stack Developer",
  description:
    "Izrada web sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa i održavanje postojećih aplikacija. Junior full-stack developer iz Beograda, otvoren za posao i freelance projekte.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
